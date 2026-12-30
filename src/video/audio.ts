import { buildAudioChain, hasAudioProcessing } from "./audio-chain"
import { denoisePcm } from "./dfn"
import { run, toBlob, withFF, writeInput } from "./ffmpeg"
import type { AudioCalibration, AudioSettings } from "./types"

const INPUT = "input.mp4"

/** The ffmpeg `-af` chain for the current settings; empty means "leave it". */
export function audioFilter(
  settings: AudioSettings,
  calibration?: AudioCalibration | null,
): string {
  return buildAudioChain(settings, calibration)
}

async function denoisePreview(
  ff: Parameters<typeof run>[0],
  at: number,
  seconds: number,
  strength: AudioSettings["strength"],
): Promise<Uint8Array> {
  const extract = await run(ff, [
    "-ss",
    String(at),
    "-t",
    String(seconds),
    "-i",
    INPUT,
    "-vn",
    "-ac",
    "1",
    "-ar",
    "48000",
    "-f",
    "f32le",
    "pre.f32",
  ])
  if (extract.code !== 0) throw new Error("This video has no audio track to enhance")

  const data = await ff.readFile("pre.f32")
  const copy = new Uint8Array(data as Uint8Array)
  const pcm = new Float32Array(copy.buffer, copy.byteOffset, copy.byteLength / 4)
  const clean = await denoisePcm(pcm, strength)
  return new Uint8Array(clean.buffer, clean.byteOffset, clean.byteLength)
}

/** Ten seconds of processed audio at the playhead, for judging the settings. */
export async function previewAudio(
  file: File,
  at: number,
  seconds: number,
  settings: AudioSettings,
  calibration?: AudioCalibration | null,
): Promise<Blob> {
  if (!hasAudioProcessing(settings)) throw new Error("No audio processing is enabled")
  const af = buildAudioChain(settings, calibration)

  return withFF(async (ff) => {
    await writeInput(ff, INPUT, file)
    try {
      if (settings.aiDenoise) {
        await ff.writeFile(
          "pre-clean.f32",
          await denoisePreview(ff, at, seconds, settings.strength),
        )
        const args = ["-f", "f32le", "-ar", "48000", "-ac", "1", "-i", "pre-clean.f32"]
        if (af) args.push("-af", af)
        args.push("-c:a", "aac", "-b:a", "128k", "preview.m4a")
        const { code } = await run(ff, args)
        if (code !== 0) throw new Error(`Audio preview failed (ffmpeg exit ${code})`)
      } else {
        const { code } = await run(ff, [
          "-ss",
          String(at),
          "-t",
          String(seconds),
          "-i",
          INPUT,
          "-vn",
          "-af",
          af,
          "-c:a",
          "aac",
          "-b:a",
          "128k",
          "preview.m4a",
        ])
        if (code !== 0) throw new Error(`Audio preview failed (ffmpeg exit ${code})`)
      }
      return toBlob(await ff.readFile("preview.m4a"), "audio/mp4")
    } finally {
      await ff.deleteFile("pre.f32").catch(() => undefined)
      await ff.deleteFile("pre-clean.f32").catch(() => undefined)
      await ff.deleteFile("preview.m4a").catch(() => undefined)
      await ff.deleteFile(INPUT).catch(() => undefined)
    }
  })
}
