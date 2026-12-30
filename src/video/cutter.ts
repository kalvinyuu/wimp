import type { FFmpeg } from "@ffmpeg/ffmpeg"
import fontURL from "./Inter.ttf?url"
import { audioFilter } from "./audio"
import { DEFAULT_AUDIO } from "./audio-chain"
import { denoiseInput } from "./dfn"
import {
  DEFAULT_EFFECTS,
  hasEffects,
  moodFilter,
  motionFilter,
  sfxFilter,
  soundFilter,
} from "./effects"
import { run, toBlob, withFF, writeInput } from "./ffmpeg"
import { mapSourceTime, outputDuration, planTimeline, toSrt } from "./transcript"
import type {
  AudioSettings,
  CaptionStyle,
  Cue,
  EffectsSettings,
  ExportOptions,
  MediaInfo,
  OutputSettings,
  Segment,
  VideoSegment,
} from "./types"

const INPUT = "input.mp4"
/** Stills default to this when the source can't be probed. */
const FALLBACK: MediaInfo = {
  duration: 0,
  width: 1920,
  height: 1080,
  fps: 30,
  hasAudio: true,
  audioChannels: 2,
}

const DEFAULT_OUTPUT: OutputSettings = { height: 0, crf: 20, vertical: false }
const DEFAULT_CAPTION_STYLE: CaptionStyle = { size: "medium", position: "bottom" }

const CAPTION_SIZE = { small: 16, medium: 20, large: 26 }

/** libass force_style. `FontSize` is in script units (PlayResY 288). */
function captionStyle(style: CaptionStyle): string {
  const size = CAPTION_SIZE[style.size]
  const top = style.position === "top"
  return (
    `FontName=Inter,FontSize=${size},PrimaryColour=&H00FFFFFF,OutlineColour=&H00000000,` +
    `BorderStyle=1,Outline=3,Shadow=1,Alignment=${top ? 8 : 2},MarginV=${top ? 24 : 36}`
  )
}

interface Resolved {
  af: string
  output: OutputSettings
  captionStyle: CaptionStyle
  effects: EffectsSettings
  captions: Cue[]
  onProgress?: (p: number) => void
}

/** Parse the stream summary ffmpeg writes to stderr for `-i <file>`. */
function readInfo(log: string): MediaInfo {
  const d = /Duration: (\d+):(\d+):(\d+(?:\.\d+)?)/.exec(log)
  const duration = d ? Number(d[1]) * 3600 + Number(d[2]) * 60 + Number(d[3]) : 0

  const videoLine = log.split("\n").find((l) => l.includes("Video:")) ?? ""
  const audioLine = log.split("\n").find((l) => l.includes("Audio:")) ?? ""
  const size = /(\d{2,5})x(\d{2,5})/.exec(videoLine)
  const fps = /([\d.]+) fps/.exec(videoLine)
  const channels = /Audio:.*?,\s*(\d+) channels/.exec(audioLine)?.[1]
  const mono = /Audio:.*?,\s*mono\b/.test(audioLine)

  // yuv420p needs even dimensions; an odd source would fail the encode.
  const even = (n: number) => (n % 2 === 0 ? n : n - 1)

  return {
    duration,
    width: even(size ? Number(size[1]) : FALLBACK.width),
    height: even(size ? Number(size[2]) : FALLBACK.height),
    fps: fps ? Math.min(60, Math.max(1, Number(fps[1]))) : FALLBACK.fps,
    hasAudio: /Stream #\d+:\d+.*: Audio:/.test(log),
    audioChannels: mono || (channels != null && Number(channels) < 2) ? 1 : 2,
  }
}

async function probe(ff: FFmpeg): Promise<MediaInfo> {
  const { log } = await run(ff, ["-hide_banner", "-i", INPUT])
  return readInfo(log)
}

const settingsOf = (options: ExportOptions): AudioSettings => options.audio ?? DEFAULT_AUDIO

const outputOf = (options: ExportOptions): OutputSettings => options.output ?? DEFAULT_OUTPUT

const effectsOf = (options: ExportOptions): EffectsSettings => options.effects ?? DEFAULT_EFFECTS

const resizeOf = (output: OutputSettings): boolean => output.vertical || output.height !== 0

const even = (n: number): number => Math.max(2, Math.round(n / 2) * 2)

/** Output frame size. `height: 0` keeps the source; vertical targets 9:16. */
function targetSize(info: MediaInfo, output: OutputSettings): { width: number; height: number } {
  if (output.vertical) {
    const height = even(output.height || 1920)
    return { width: even((height * 9) / 16), height }
  }
  if (!output.height) return { width: info.width, height: info.height }
  // Never upscale a source smaller than the requested preset.
  const height = even(Math.min(output.height, info.height))
  return { width: even((info.width * height) / info.height), height }
}

/** Fit the source into the target, padding or blurring the background. */
function videoChain(
  index: number,
  width: number,
  height: number,
  fps: number,
  vertical: boolean,
  motion: EffectsSettings["motion"],
  seconds: number,
): string {
  const fit = vertical
    ? `[${index}:v]setpts=PTS-STARTPTS,split=2[bg${index}][fg${index}];` +
      `[bg${index}]scale=${width}:${height}:force_original_aspect_ratio=increase,` +
      `crop=${width}:${height},boxblur=15:1[bgf${index}];` +
      `[fg${index}]scale=${width}:${height}:force_original_aspect_ratio=decrease[fgs${index}];` +
      `[bgf${index}][fgs${index}]overlay=(W-w)/2:(H-h)/2,setsar=1,fps=${fps},format=yuv420p`
    : `[${index}:v]setpts=PTS-STARTPTS,scale=${width}:${height}:force_original_aspect_ratio=decrease,` +
      `pad=${width}:${height}:(ow-iw)/2:(oh-ih)/2:color=black,setsar=1,fps=${fps},format=yuv420p`

  const move = motionFilter(motion, seconds, fps, width, height)
  return `${fit}${move ? `,${move}` : ""}[v${index}]`
}

/** True when cutting changed nothing, so the lossless copy path still applies. */
const isUncut = (plan: Segment[], timeline: Segment[]): boolean =>
  plan.length === timeline.length &&
  plan.every(
    (seg, i) =>
      seg.kind === "video" &&
      timeline[i]?.kind === "video" &&
      Math.abs(seg.start - (timeline[i] as VideoSegment).start) < 1e-6 &&
      Math.abs(seg.end - (timeline[i] as VideoSegment).end) < 1e-6,
  )

/** Split the source into one MP4 per section. Stream copy unless cut/processed. */
export async function exportSections(
  file: File,
  sections: VideoSegment[],
  options: ExportOptions = {},
  onProgress?: (p: number) => void,
): Promise<Blob[]> {
  const removed = options.removed ?? []
  const settings = settingsOf(options)
  const af = audioFilter(settings, options.calibration)
  const captions = options.captions ?? []
  const output = outputOf(options)
  const style = options.captionStyle ?? DEFAULT_CAPTION_STYLE
  const effects = effectsOf(options)

  return withFF(async (ff) => {
    await writeInput(ff, INPUT, file)
    try {
      if (settings.aiDenoise) {
        await denoiseInput(ff, settings.strength, (p) => onProgress?.(p * 0.4))
      }
      const progress = settings.aiDenoise ? (p: number) => onProgress?.(0.4 + p * 0.6) : onProgress

      if (
        removed.length === 0 &&
        !af &&
        captions.length === 0 &&
        !resizeOf(output) &&
        !hasEffects(effects) &&
        !settings.aiDenoise
      ) {
        return await copySections(ff, sections, progress)
      }

      const info = await probe(ff)
      const out: Blob[] = []
      let cursor = 0
      for (let i = 0; i < sections.length; i++) {
        const plan = planTimeline([sections[i]], removed)
        const length = outputDuration(plan)
        const cues = captions
          .filter((c) => c.end > cursor + 1e-6 && c.start < cursor + length - 1e-6)
          .map((c) => ({
            text: c.text,
            start: Math.max(0, c.start - cursor),
            end: Math.min(length, c.end - cursor),
          }))
        cursor += length
        if (plan.length === 0) continue
        out.push(
          await renderPlan(ff, plan, info, {
            af,
            output,
            captionStyle: style,
            effects,
            captions: cues,
            onProgress: (p) => progress?.((i + p) / sections.length),
          }),
        )
      }
      return out
    } finally {
      await ff.deleteFile(INPUT).catch(() => undefined)
    }
  })
}

/**
 * One joined MP4 for the whole timeline.
 *
 * Nothing enabled → stream-copy join (lossless, fast). Audio processing only →
 * one pass with the video copied. Cuts, stills or captions → a single re-encode
 * that normalises every part to the source's size and frame rate.
 */
export async function exportVideo(
  file: File,
  timeline: Segment[],
  options: ExportOptions = {},
  onProgress?: (p: number) => void,
): Promise<Blob> {
  const removed = options.removed ?? []
  const settings = settingsOf(options)
  const af = audioFilter(settings, options.calibration)
  const captions = options.captions ?? []
  const output = outputOf(options)
  const style = options.captionStyle ?? DEFAULT_CAPTION_STYLE
  const effects = effectsOf(options)
  const plan = planTimeline(timeline, removed)

  if (plan.length === 0) throw new Error("Nothing left to export: the cuts removed everything")

  return withFF(async (ff) => {
    await writeInput(ff, INPUT, file)
    try {
      if (settings.aiDenoise) {
        await denoiseInput(ff, settings.strength, (p) => onProgress?.(p * 0.4))
      }
      const progress = settings.aiDenoise ? (p: number) => onProgress?.(0.4 + p * 0.6) : onProgress

      const hasStills = plan.some((s) => s.kind === "still")

      if (
        !hasStills &&
        !af &&
        captions.length === 0 &&
        !resizeOf(output) &&
        !hasEffects(effects) &&
        !settings.aiDenoise
      ) {
        if (isUncut(plan, timeline)) {
          return await joinCopy(ff, plan as VideoSegment[], progress)
        }
        // Cuts with no other processing: audio must be re-encoded with the
        // video, or the stream copy would drift at every boundary.
        const info = await probe(ff)
        return await renderPlan(ff, plan, info, {
          af,
          output,
          captionStyle: style,
          effects,
          captions,
          onProgress: progress,
        })
      }

      const info = await probe(ff)
      return await renderPlan(ff, plan, info, {
        af,
        output,
        captionStyle: style,
        effects,
        captions,
        onProgress: progress,
      })
    } finally {
      await ff.deleteFile(INPUT).catch(() => undefined)
    }
  })
}

async function copySections(
  ff: FFmpeg,
  sections: VideoSegment[],
  onProgress?: (p: number) => void,
): Promise<Blob[]> {
  const out: Blob[] = []
  for (let i = 0; i < sections.length; i++) {
    const s = sections[i]
    const name = `sec${i}.mp4`
    const { code } = await run(
      ff,
      [
        "-ss",
        String(s.start),
        "-t",
        String(s.end - s.start),
        "-i",
        INPUT,
        "-c",
        "copy",
        "-avoid_negative_ts",
        "make_zero",
        name,
      ],
      { progress: (p) => onProgress?.((i + p) / sections.length) },
    )
    if (code !== 0) throw new Error(`Section export failed (ffmpeg exit ${code})`)
    out.push(toBlob(await ff.readFile(name)))
    await ff.deleteFile(name).catch(() => undefined)
  }
  return out
}

async function joinCopy(
  ff: FFmpeg,
  parts: VideoSegment[],
  onProgress?: (p: number) => void,
): Promise<Blob> {
  const names: string[] = []

  for (let i = 0; i < parts.length; i++) {
    const p = parts[i]
    const name = `part${i}.mp4`
    const { code } = await run(
      ff,
      [
        "-ss",
        String(p.start),
        "-t",
        String(p.end - p.start),
        "-i",
        INPUT,
        "-c",
        "copy",
        "-avoid_negative_ts",
        "make_zero",
        name,
      ],
      { progress: (x) => onProgress?.((i + x) / (parts.length + 1)) },
    )
    if (code !== 0) throw new Error(`Part export failed (ffmpeg exit ${code})`)
    names.push(name)
  }

  await ff.writeFile("list.txt", names.map((n) => `file '${n}'`).join("\n"))
  const { code } = await run(
    ff,
    [
      "-f",
      "concat",
      "-safe",
      "0",
      "-i",
      "list.txt",
      "-c",
      "copy",
      "-movflags",
      "+faststart",
      "out.mp4",
    ],
    { progress: (x) => onProgress?.((parts.length + x) / (parts.length + 1)) },
  )

  const data = await ff.readFile("out.mp4")
  for (const n of [...names, "list.txt", "out.mp4"]) await ff.deleteFile(n).catch(() => undefined)
  if (code !== 0) throw new Error(`Join failed (ffmpeg exit ${code})`)
  return toBlob(data)
}

async function renderPlan(
  ff: FFmpeg,
  plan: Segment[],
  info: MediaInfo,
  hooks: Resolved,
): Promise<Blob> {
  const { width, height } = targetSize(info, hooks.output)
  const fps = Number(info.fps.toFixed(3))
  const inputs: string[] = []
  const graph: string[] = []
  const temps: string[] = []
  let concat = ""

  try {
    for (let i = 0; i < plan.length; i++) {
      const seg = plan[i]
      const dur = seg.kind === "still" ? seg.seconds : seg.end - seg.start

      if (seg.kind === "still") {
        const name = `still${temps.length}.${seg.ext}`
        temps.push(name)
        await ff.writeFile(name, new Uint8Array(await seg.png.arrayBuffer()))
        inputs.push("-loop", "1", "-t", String(dur), "-i", name)
      } else {
        inputs.push("-ss", String(seg.start), "-t", String(dur), "-i", INPUT)
      }

      graph.push(
        videoChain(i, width, height, fps, hooks.output.vertical, hooks.effects.motion, dur),
      )

      if (seg.kind === "video" && info.hasAudio) {
        const layout =
          info.audioChannels === 1
            ? "pan=stereo|c0=c0|c1=c0,aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo"
            : "aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo"
        graph.push(`[${i}:a]asetpts=PTS-STARTPTS,aresample=48000,${layout}[a${i}]`)
      } else {
        graph.push(
          `anullsrc=r=48000:cl=stereo,atrim=duration=${dur},asetpts=PTS-STARTPTS,` +
            `aformat=sample_fmts=fltp[a${i}]`,
        )
      }
      concat += `[v${i}][a${i}]`
    }

    graph.push(`${concat}concat=n=${plan.length}:v=1:a=1[vout][aout]`)

    let videoOut = "[vout]"
    let audioOut = "[aout]"

    // The voice chain runs once on the joined audio, so compression/loudness do
    // not restart at every cut. Normalise the layout first: if the joined audio
    // is mono, `-ac 2` at the encoder would add +3 dB after loudnorm.
    if (hooks.af) {
      graph.push(
        "[aout]aresample=48000,aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo[ajoin]",
      )
      graph.push(`[ajoin]${hooks.af}[avoice]`)
      audioOut = "[avoice]"
    }

    const mood = moodFilter(hooks.effects.mood)
    if (mood) {
      graph.push(`[vout]${mood}[vmood]`)
      videoOut = "[vmood]"
    }

    if (hooks.captions.length > 0) {
      await ff.writeFile("subs.srt", new TextEncoder().encode(toSrt(hooks.captions)))
      const font = await fetch(fontURL)
      await ff.writeFile("Inter.ttf", new Uint8Array(await font.arrayBuffer()))
      temps.push("subs.srt", "Inter.ttf")
      graph.push(
        `${videoOut}subtitles=subs.srt:fontsdir=.:force_style='${captionStyle(hooks.captionStyle)}'[vcap]`,
      )
      videoOut = "[vcap]"
    }

    const total = outputDuration(plan)
    const audioInputs = [audioOut]

    const bed = soundFilter(hooks.effects.sound, total)
    if (bed) {
      graph.push(`${bed}[abed]`)
      audioInputs.push("[abed]")
    }

    hooks.effects.sfx.forEach((cue, i) => {
      const at = mapSourceTime(plan, cue.at)
      if (at >= total - 0.05) return
      const ms = Math.round(Math.max(0, at) * 1000)
      graph.push(`${sfxFilter(cue.preset)},adelay=${ms}|${ms}[sc${i}]`)
      audioInputs.push(`[sc${i}]`)
    })

    if (audioInputs.length > 1) {
      graph.push(
        `${audioInputs.join("")}amix=inputs=${audioInputs.length}:duration=first:normalize=0[aoutmix]`,
      )
      audioOut = "[aoutmix]"
    }

    const { code } = await run(
      ff,
      [
        ...inputs,
        "-filter_complex",
        graph.join(";"),
        "-map",
        videoOut,
        "-map",
        audioOut,
        "-c:v",
        "libx264",
        "-preset",
        "veryfast",
        "-crf",
        String(hooks.output.crf),
        "-pix_fmt",
        "yuv420p",
        "-c:a",
        "aac",
        "-b:a",
        "128k",
        "-ar",
        "48000",
        "-ac",
        "2",
        "-movflags",
        "+faststart",
        "out.mp4",
      ],
      { progress: hooks.onProgress },
    )

    if (code !== 0) throw new Error(`Render failed (ffmpeg exit ${code})`)
    return toBlob(await ff.readFile("out.mp4"))
  } finally {
    // Clean the whole working set so the next export starts from an empty MEMFS.
    for (const n of [...temps, "out.mp4"]) await ff.deleteFile(n).catch(() => undefined)
  }
}
