import { useRef } from "preact/hooks"
import { useComputed, useSignal, useSignalEffect } from "@preact/signals"
import type { FunctionComponent } from "preact"
import { exportSections, exportVideo } from "./cutter"
import { detectScenes } from "./detect"
import { previewAudio } from "./audio"
import { analyzeAudio } from "./calibrate"
import {
  applyPreset,
  DEFAULT_AUDIO,
  hasAudioProcessing,
  needsCalibration,
  VOICE_PRESETS,
} from "./audio-chain"
import { findPauses, transcribe as transcribeVideo } from "./speech"
import {
  findFillers,
  groupCues,
  mapSourceTime,
  mergeRanges,
  outputDuration,
  planTimeline,
  retimeCues,
  toSrt,
} from "./transcript"
import { LANGUAGES, targetsFor, translateCues, type LanguageCode } from "./translate"
import { MOOD_PRESETS, MOTION_PRESETS, SFX_PRESETS, SOUND_PRESETS, sfxLabel } from "./effects"
import { dataUrlToBlob, parseProject, serializeProject, type VideoProject } from "./project"
import type {
  AudioCalibration,
  AudioSettings,
  AudioStrength,
  Cue,
  LoudnessTarget,
  MoodPreset,
  MotionPreset,
  Range,
  Segment,
  SfxPreset,
  SoundCue,
  SoundPreset,
  VideoSegment,
  VoicePreset,
  Word,
} from "./types"
import { StillEditor } from "./StillEditor"
import { VideoCapture } from "./VideoCapture"

interface Still {
  id: string
  blob: Blob
  ext: string
  seconds: number
  /** How many video segments come before this still. */
  after: number
  /** Bumped on every edit so the thumbnail remounts and re-makes its URL. */
  rev: number
}

const StillThumb: FunctionComponent<{ blob: Blob }> = ({ blob }) => {
  const src = useSignal("")
  useSignalEffect(() => {
    const objectUrl = URL.createObjectURL(blob)
    src.value = objectUrl
    return () => URL.revokeObjectURL(objectUrl)
  })
  return <img src={src.value} alt="" className="h-10 w-16 rounded object-cover" />
}

const extOf = (blob: Blob): string => (blob.type.split("/")[1] || "png").replace("jpeg", "jpg")

const clock = (seconds: number): string => {
  const s = Math.max(0, seconds)
  const m = Math.floor(s / 60)
  return `${String(m).padStart(2, "0")}:${(s - m * 60).toFixed(1).padStart(4, "0")}`
}

const download = (blob: Blob, name: string): void => {
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = name
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

const downloadText = (text: string, name: string): void => {
  download(new Blob([text], { type: "application/x-subrip" }), name)
}

const downloadJson = (text: string, name: string): void => {
  download(new Blob([text], { type: "application/json" }), name)
}

const PROJECT_KEY = "wimp-video-project"
/** localStorage is ~5 MB; skip the autosave rather than throw on a big project. */
const AUTOSAVE_LIMIT = 4_500_000

type AudioToggle =
  | "roomTamer"
  | "gate"
  | "highpass"
  | "mudCut"
  | "deEsser"
  | "presence"
  | "air"
  | "saturation"

const AUDIO_TOGGLES: { key: AudioToggle; label: string }[] = [
  { key: "roomTamer", label: "Room tamer" },
  { key: "gate", label: "Noise gate" },
  { key: "highpass", label: "High-pass" },
  { key: "mudCut", label: "Mud cut" },
  { key: "deEsser", label: "De-esser" },
  { key: "presence", label: "Presence" },
  { key: "air", label: "Air" },
  { key: "saturation", label: "Saturation" },
]

export const VideoEditor: FunctionComponent = () => {
  const file = useSignal<File | null>(null)
  const url = useSignal("")
  const duration = useSignal(0)
  const time = useSignal(0)
  const cuts = useSignal<number[]>([])
  const stills = useSignal<Still[]>([])
  const editing = useSignal<Still | null>(null)
  const recordOpen = useSignal(false)
  const busy = useSignal("")
  const progress = useSignal(0)
  const error = useSignal("")

  // Audio and transcript state.
  const audio = useSignal<AudioSettings>({ ...DEFAULT_AUDIO })
  const calibration = useSignal<AudioCalibration | null>(null)
  const outHeight = useSignal<0 | 720 | 1080>(0)
  const crf = useSignal(20)
  const vertical = useSignal(false)
  const capSize = useSignal<"small" | "medium" | "large">("medium")
  const capPos = useSignal<"bottom" | "top">("bottom")
  const motion = useSignal<MotionPreset>("none")
  const mood = useSignal<MoodPreset>("none")
  const sound = useSignal<SoundPreset>("none")
  const sfx = useSignal<SoundCue[]>([])
  const sfxPreset = useSignal<SfxPreset>("whoosh")
  const minPause = useSignal(0.7)
  const pauses = useSignal<Range[]>([])
  const words = useSignal<Word[]>([])
  const removed = useSignal<number[]>([])
  const captionsOn = useSignal(false)
  const previewUrl = useSignal("")

  // Captions are source-time cues so edits and translations survive retiming.
  const captions = useSignal<Cue[]>([])
  const captionsEdited = useSignal(false)
  const sourceLang = useSignal<LanguageCode>("en")
  const targetLang = useSignal<LanguageCode>("es")
  const pendingProject = useSignal<VideoProject | null>(null)
  const restoring = useSignal(false)

  const videoRef = useRef<HTMLVideoElement>(null)
  const stillInput = useRef<HTMLInputElement>(null)
  const projectInput = useRef<HTMLInputElement>(null)
  const stillAfter = useRef(0)

  // Free the previous object URL whenever the source changes or the page closes.
  useSignalEffect(() => {
    const current = url.value
    return () => {
      if (current) URL.revokeObjectURL(current)
    }
  })

  // Same for the processed-audio preview.
  useSignalEffect(() => {
    const current = previewUrl.value
    return () => {
      if (current) URL.revokeObjectURL(current)
    }
  })

  useSignalEffect(() => {
    const video = videoRef.current
    if (!video) return
    const onTime = () => (time.value = video.currentTime)
    video.addEventListener("timeupdate", onTime)
    return () => video.removeEventListener("timeupdate", onTime)
  })

  // Restore the last autosave once; it is applied when the video is opened.
  useSignalEffect(() => {
    const saved = localStorage.getItem(PROJECT_KEY)
    if (!saved) return
    try {
      pendingProject.value = parseProject(saved)
    } catch {
      localStorage.removeItem(PROJECT_KEY)
    }
  })

  // Autosave edits (debounced). Skipped until a video is open, so restoring a
  // pending project cannot be overwritten by the empty initial state.
  useSignalEffect(() => {
    if (!file.value || restoring.value) return
    const snapshot = {
      cuts: cuts.value,
      stills: stills.value,
      audio: audio.value,
      output: { height: outHeight.value, crf: crf.value, vertical: vertical.value },
      captionStyle: { size: capSize.value, position: capPos.value },
      effects: { motion: motion.value, mood: mood.value, sound: sound.value, sfx: sfx.value },
      minPause: minPause.value,
      pauses: pauses.value,
      words: words.value,
      removed: removed.value,
      captions: captions.value,
      captionsEdited: captionsEdited.value,
      sourceLang: sourceLang.value,
      targetLang: targetLang.value,
    }
    const handle = setTimeout(() => {
      void serializeProject(snapshot)
        .then((text) => {
          if (text.length <= AUTOSAVE_LIMIT) localStorage.setItem(PROJECT_KEY, text)
        })
        .catch(() => undefined)
    }, 1000)
    return () => clearTimeout(handle)
  })

  const videoSegments = useComputed<VideoSegment[]>(() => {
    const total = duration.value
    if (!total) return []
    const marks = [0, ...cuts.value.filter((c) => c > 0.05 && c < total - 0.05), total]
    return marks.slice(1).map((end, i) => ({ kind: "video", start: marks[i], end }))
  })

  const timeline = useComputed<Segment[]>(() => {
    const parts = videoSegments.value
    const out: Segment[] = []
    for (let i = 0; i < parts.length; i++) {
      out.push(parts[i])
      for (const s of stills.value) {
        if (s.after === i) out.push({ kind: "still", png: s.blob, ext: s.ext, seconds: s.seconds })
      }
    }
    return out
  })

  /** Source spans the user asked to cut out: filler words + detected pauses. */
  const removedRanges = useComputed<Range[]>(() => {
    const spans: Range[] = []
    for (const index of removed.value) {
      const word = words.value[index]
      if (word) spans.push({ start: Math.max(0, word.start - 0.05), end: word.end + 0.05 })
    }
    // Leave a little room at each edge so the cut does not clip a consonant.
    for (const pause of pauses.value) {
      spans.push({ start: pause.start + 0.08, end: pause.end - 0.08 })
    }
    return mergeRanges(spans.filter((r) => r.end - r.start > 0.05))
  })

  const plan = useComputed(() => planTimeline(timeline.value, removedRanges.value))
  const outputLength = useComputed(() => outputDuration(plan.value))
  const removedSet = useComputed(() => new Set(removed.value))

  const captionCues = useComputed(() =>
    captionsOn.value ? retimeCues(captions.value, plan.value) : [],
  )

  // Captions follow the transcript until the user edits or translates them.
  // After that only "Regenerate" replaces the text, so edits are never lost.
  useSignalEffect(() => {
    const dropped = removedSet.value
    const kept = words.value.filter((_, i) => !dropped.has(i))
    if (captionsEdited.value) return
    captions.value = groupCues(kept)
  })

  const loadFile = (picked: File | undefined): void => {
    if (!picked) return
    file.value = picked
    url.value = URL.createObjectURL(picked)
    duration.value = 0
    time.value = 0
    cuts.value = []
    stills.value = []
    pauses.value = []
    words.value = []
    removed.value = []
    captions.value = []
    captionsEdited.value = false
    captionsOn.value = false
    audio.value = { ...DEFAULT_AUDIO }
    calibration.value = null
    previewUrl.value = ""
    error.value = ""

    const pending = pendingProject.value
    pendingProject.value = null
    if (pending) void applyProject(pending)
  }

  const addCut = (): void => {
    const video = videoRef.current
    if (!video) return
    const at = Number(video.currentTime.toFixed(3))
    const total = duration.value
    if (at <= 0.1 || at >= total - 0.1) return
    if (cuts.value.some((c) => Math.abs(c - at) < 0.2)) return
    cuts.value = [...cuts.value, at].sort((a, b) => a - b)
  }

  const run = async (label: string, job: () => Promise<void>): Promise<void> => {
    busy.value = label
    progress.value = 0
    error.value = ""
    try {
      await job()
    } catch (e) {
      error.value = e instanceof Error ? e.message : String(e)
    } finally {
      busy.value = ""
      progress.value = 0
    }
  }

  const ensureCalibration = async (source: File): Promise<AudioCalibration | null> => {
    if (calibration.value) return calibration.value
    if (!needsCalibration(audio.value)) return null
    const measured = await analyzeAudio(source)
    calibration.value = measured
    return measured
  }

  const calibrate = (): Promise<void> =>
    run("Calibrating audio…", async () => {
      const source = file.value
      if (!source) return
      calibration.value = await analyzeAudio(source)
    })

  const applyProject = async (project: VideoProject): Promise<void> => {
    restoring.value = true
    try {
      const restored = await Promise.all(
        project.stills.map(async (still) => ({ ...still, blob: await dataUrlToBlob(still.png) })),
      )
      cuts.value = project.cuts
      stills.value = restored.map((still) => ({
        id: crypto.randomUUID(),
        blob: still.blob,
        ext: still.ext,
        seconds: still.seconds,
        after: still.after,
        rev: 0,
      }))
      audio.value = project.audio
      calibration.value = null
      outHeight.value = project.output.height
      crf.value = project.output.crf
      vertical.value = project.output.vertical
      capSize.value = project.captionStyle.size
      capPos.value = project.captionStyle.position
      motion.value = project.effects.motion
      mood.value = project.effects.mood
      sound.value = project.effects.sound
      sfx.value = project.effects.sfx
      minPause.value = project.minPause
      pauses.value = project.pauses
      words.value = project.words
      removed.value = project.removed
      captionsEdited.value = project.captionsEdited
      captions.value = project.captions
      sourceLang.value = project.sourceLang
      targetLang.value = project.targetLang
      error.value = ""
    } catch (e) {
      error.value = e instanceof Error ? e.message : String(e)
    } finally {
      restoring.value = false
    }
  }

  const openProject = async (picked: File | undefined): Promise<void> => {
    if (!picked) return
    try {
      const project = parseProject(await picked.text())
      if (!file.value) {
        pendingProject.value = project
        error.value = "Project loaded. Open the matching video to continue."
        return
      }
      await applyProject(project)
    } catch (e) {
      error.value = e instanceof Error ? e.message : String(e)
    }
  }

  const saveProject = (): Promise<void> =>
    run("Saving project…", async () => {
      const text = await serializeProject({
        cuts: cuts.value,
        stills: stills.value,
        audio: audio.value,
        output: { height: outHeight.value, crf: crf.value, vertical: vertical.value },
        captionStyle: { size: capSize.value, position: capPos.value },
        effects: { motion: motion.value, mood: mood.value, sound: sound.value, sfx: sfx.value },
        minPause: minPause.value,
        pauses: pauses.value,
        words: words.value,
        removed: removed.value,
        captions: captions.value,
        captionsEdited: captionsEdited.value,
        sourceLang: sourceLang.value,
        targetLang: targetLang.value,
      })
      downloadJson(text, "wimp-project.json")
    })

  const detect = (): Promise<void> =>
    run("Finding scene changes…", async () => {
      const source = file.value
      if (!source) return
      cuts.value = await detectScenes(source, { onProgress: (p) => (progress.value = p) })
      if (cuts.value.length === 0) error.value = "No scene changes found. Add cuts by hand."
    })

  const transcribe = (): Promise<void> =>
    run("Transcribing (first run downloads the model)…", async () => {
      const source = file.value
      if (!source) return
      const result = await transcribeVideo(source, (p) => (progress.value = p))
      words.value = result
      removed.value = findFillers(result)
      captionsEdited.value = false
      captionsOn.value = result.length > 0
      if (result.length === 0) error.value = "No speech found in this video."
    })

  const detectPauses = (): Promise<void> =>
    run("Finding pauses…", async () => {
      const source = file.value
      if (!source) return
      pauses.value = await findPauses(source, minPause.value)
      if (pauses.value.length === 0) error.value = "No pauses that long were found."
    })

  const preview = (): Promise<void> =>
    run("Rendering audio preview…", async () => {
      const source = file.value
      if (!source) return
      const blob = await previewAudio(
        source,
        time.value,
        10,
        audio.value,
        await ensureCalibration(source),
      )
      previewUrl.value = URL.createObjectURL(blob)
    })

  const toggleWord = (index: number): void => {
    const next = new Set(removed.value)
    if (next.has(index)) next.delete(index)
    else next.add(index)
    removed.value = [...next].sort((a, b) => a - b)
  }

  const editCue = (index: number, text: string): void => {
    captions.value = captions.value.map((cue, i) => (i === index ? { ...cue, text } : cue))
    captionsEdited.value = true
  }

  const splitCue = (index: number): void => {
    const cue = captions.value[index]
    if (!cue) return
    const parts = cue.text.trim().split(/\s+/)
    if (parts.length < 2) return
    const mid = Math.ceil(parts.length / 2)
    const at = cue.start + ((cue.end - cue.start) * mid) / parts.length
    const next = [...captions.value]
    next.splice(
      index,
      1,
      { ...cue, text: parts.slice(0, mid).join(" "), end: at },
      { ...cue, text: parts.slice(mid).join(" "), start: at },
    )
    captions.value = next
    captionsEdited.value = true
  }

  const mergeCue = (index: number): void => {
    const first = captions.value[index]
    const second = captions.value[index + 1]
    if (!first || !second) return
    const next = [...captions.value]
    next.splice(index, 2, {
      text: `${first.text} ${second.text}`.trim(),
      start: first.start,
      end: second.end,
    })
    captions.value = next
    captionsEdited.value = true
  }

  const deleteCue = (index: number): void => {
    captions.value = captions.value.filter((_, i) => i !== index)
    captionsEdited.value = true
  }

  const addSfx = (): void => {
    sfx.value = [
      ...sfx.value,
      { id: crypto.randomUUID(), at: Number(time.value.toFixed(3)), preset: sfxPreset.value },
    ]
  }

  const removeSfx = (id: string): void => {
    sfx.value = sfx.value.filter((cue) => cue.id !== id)
  }

  const patchAudio = (patch: Partial<AudioSettings>): void => {
    audio.value = { ...audio.value, ...patch }
  }

  const setPreset = (preset: VoicePreset): void => {
    audio.value = applyPreset(preset)
  }

  const regenerateCaptions = (): void => {
    captionsEdited.value = false
    const dropped = removedSet.value
    captions.value = groupCues(words.value.filter((_, i) => !dropped.has(i)))
  }

  const translate = (): Promise<void> =>
    run("Translating captions (first run downloads the model)…", async () => {
      if (captions.value.length === 0) {
        error.value = "Transcribe the video first, so there is something to translate."
        return
      }
      const translated = await translateCues(
        captions.value,
        sourceLang.value,
        targetLang.value,
        (p) => (progress.value = p),
      )
      captionsEdited.value = true
      captions.value = translated
      captionsOn.value = true
      // The cues are now in the target language; treat that as the source for
      // any second pass, so they are never translated as the wrong language.
      sourceLang.value = targetLang.value
      const allowed = targetsFor(sourceLang.value)
      if (!allowed.includes(targetLang.value)) targetLang.value = allowed[0]
    })

  const exportAll = (): Promise<void> =>
    run(
      plan.value.some((s) => s.kind === "still") ||
        removedRanges.value.length > 0 ||
        captionCues.value.length > 0 ||
        hasAudioProcessing(audio.value) ||
        outHeight.value !== 0 ||
        vertical.value ||
        motion.value !== "none" ||
        mood.value !== "none" ||
        sound.value !== "none" ||
        sfx.value.length > 0
        ? "Rendering video…"
        : "Joining video…",
      async () => {
        const source = file.value
        if (!source) return
        const cal = await ensureCalibration(source)
        const blob = await exportVideo(
          source,
          timeline.value,
          {
            audio: audio.value,
            calibration: cal,
            output: { height: outHeight.value, crf: crf.value, vertical: vertical.value },
            captionStyle: { size: capSize.value, position: capPos.value },
            effects: { motion: motion.value, mood: mood.value, sound: sound.value, sfx: sfx.value },
            removed: removedRanges.value,
            captions: captionCues.value,
          },
          (p) => (progress.value = p),
        )
        download(blob, "wimp-video.mp4")
      },
    )

  const exportParts = (): Promise<void> =>
    run("Exporting sections…", async () => {
      const source = file.value
      if (!source) return
      const cal = await ensureCalibration(source)
      const blobs = await exportSections(
        source,
        videoSegments.value,
        {
          audio: audio.value,
          calibration: cal,
          output: { height: outHeight.value, crf: crf.value, vertical: vertical.value },
          captionStyle: { size: capSize.value, position: capPos.value },
          effects: { motion: motion.value, mood: mood.value, sound: sound.value, sfx: sfx.value },
          removed: removedRanges.value,
          captions: captionCues.value,
        },
        (p) => (progress.value = p),
      )
      for (let i = 0; i < blobs.length; i++) {
        download(blobs[i], `wimp-section-${i + 1}.mp4`)
        // Browsers throttle a burst of downloads; give each one room.
        await new Promise((resolve) => setTimeout(resolve, 300))
      }
    })

  const pickStill = (after: number): void => {
    stillAfter.current = after
    stillInput.current?.click()
  }

  const addStill = (picked: File | undefined): void => {
    if (!picked || !picked.type.startsWith("image/")) return
    stills.value = [
      ...stills.value,
      {
        id: crypto.randomUUID(),
        blob: picked,
        ext: extOf(picked),
        seconds: 3,
        after: stillAfter.current,
        rev: 0,
      },
    ]
  }

  const patchStill = (id: string, patch: Partial<Still>): void => {
    stills.value = stills.value.map((s) => (s.id === id ? { ...s, ...patch, rev: s.rev + 1 } : s))
  }

  const removeStill = (id: string): void => {
    stills.value = stills.value.filter((s) => s.id !== id)
  }

  const shiftStill = (still: Still, delta: number): void => {
    const max = videoSegments.value.length - 1
    const next = Math.min(max, Math.max(0, still.after + delta))
    if (next !== still.after) patchStill(still.id, { after: next })
  }

  // Shared document actions (desktop header and mobile scroll strip).
  const actions = (
    <>
      <button
        type="button"
        onClick={() => projectInput.current?.click()}
        className="btn-premium btn-premium-secondary"
      >
        Open project
      </button>
      <button
        type="button"
        onClick={saveProject}
        disabled={!file.value || busy.value !== ""}
        className="btn-premium btn-premium-secondary disabled:opacity-40"
      >
        Save project
      </button>
      <button
        type="button"
        onClick={() => (recordOpen.value = true)}
        className="btn-premium btn-premium-secondary"
      >
        Record
      </button>
      <label className="btn-premium btn-premium-primary cursor-pointer">
        Open video
        <input
          type="file"
          accept="video/*"
          className="hidden"
          onChange={(e) => loadFile(e.currentTarget.files?.[0])}
        />
      </label>
    </>
  )

  return (
    <div className="flex h-dvh w-full flex-col overflow-hidden bg-[var(--wimp-bg)] text-[var(--wimp-text)]">
      <header className="wimp-header flex h-14 shrink-0 items-center justify-between gap-3 px-3 md:px-4 z-50">
        <div className="flex min-w-0 items-center gap-3">
          <a href="#" className="flex items-center gap-2 no-underline">
            <span
              aria-hidden="true"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[var(--wimp-border-strong)] bg-[var(--wimp-surface-2)] text-[11px] font-semibold text-[var(--wimp-accent)]"
            >
              W
            </span>
            <span className="text-[15px] font-semibold text-[var(--wimp-text)]">wimp</span>
          </a>
          <nav
            aria-label="Editor mode"
            className="hidden sm:flex items-center gap-0.5 rounded-[10px] border border-[var(--wimp-border)] bg-[var(--wimp-bg)] p-1"
          >
            <a href="#" className="wimp-mode-tab">
              Image
            </a>
            <a href="#video" aria-current="page" className="wimp-mode-tab">
              Video
            </a>
          </nav>
          <h1 className="sr-only">Wimp Video</h1>
        </div>
        <div className="hidden md:flex items-center gap-1.5">{actions}</div>
      </header>

      <div className="flex md:hidden items-center gap-2 overflow-x-auto border-b border-[var(--wimp-border)] bg-[var(--wimp-surface)] px-3 py-2 shrink-0 [&>*]:shrink-0 [&>*]:whitespace-nowrap">
        {actions}
      </div>

      <input
        type="file"
        accept="image/*"
        ref={stillInput}
        className="hidden"
        onChange={(e) => {
          addStill(e.currentTarget.files?.[0])
          e.currentTarget.value = ""
        }}
      />

      <input
        type="file"
        accept="application/json,.json"
        ref={projectInput}
        className="hidden"
        onChange={(e) => {
          void openProject(e.currentTarget.files?.[0])
          e.currentTarget.value = ""
        }}
      />

      <div className="flex min-h-0 flex-1 flex-col">
        {pendingProject.value && (
          <div className="flex flex-wrap items-center gap-2 rounded-[10px] border border-[rgba(226,160,63,0.36)] bg-[var(--wimp-accent-soft)] px-3 py-2 text-xs text-[var(--wimp-text)]">
            Project loaded. Open the matching video to continue.
            <button
              onClick={() => (pendingProject.value = null)}
              className="btn-premium btn-premium-secondary ml-auto"
            >
              Discard
            </button>
          </div>
        )}

        <div className="flex min-h-0 flex-1 overflow-hidden">
          <div className="flex min-w-0 flex-1 flex-col overflow-y-auto wimp-scroll xl:flex-row xl:overflow-hidden">
            <main className="wimp-scroll min-w-0 flex-1 space-y-4 p-3 md:p-4 xl:overflow-y-auto">
              {file.value ? (
                <video
                  ref={videoRef}
                  src={url.value}
                  controls
                  playsInline
                  className="w-full rounded-[10px] border border-[var(--wimp-border)] bg-black"
                  onLoadedMetadata={(e) => (duration.value = e.currentTarget.duration || 0)}
                />
              ) : (
                <div className="flex aspect-video w-full flex-col items-center justify-center rounded-[12px] border border-dashed border-[var(--wimp-border-strong)] bg-[var(--wimp-surface)] px-6 text-center">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--wimp-border-strong)] bg-[var(--wimp-surface-2)] text-[var(--wimp-text-3)]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinejoin="round"
                      className="h-4 w-4"
                    >
                      <polygon points="8 5 19 12 8 19 8 5" />
                    </svg>
                  </span>
                  <p className="mt-3 text-[15px] font-semibold text-[var(--wimp-text)]">
                    No video yet
                  </p>
                  <p className="wimp-muted mt-1 max-w-xs">
                    Use Open video or Record above to preview and edit a clip here.
                  </p>
                </div>
              )}
              <div className="premium-card space-y-3 p-4">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="wimp-section-title">Timeline</h2>
                  <span className="font-mono text-[11px] tabular-nums text-[var(--wimp-text-2)]">
                    {clock(time.value)} / {clock(duration.value)}
                  </span>
                </div>
                <div className="wimp-timeline relative h-10 overflow-hidden rounded-[6px] border border-[var(--wimp-border)] bg-[var(--wimp-bg)]">
                  {!file.value && (
                    <span className="absolute inset-0 flex items-center justify-center text-[11px] text-[var(--wimp-text-3)]">
                      Timeline preview
                    </span>
                  )}
                  {videoSegments.value.map((segment, i) => {
                    const left = duration.value ? (segment.start / duration.value) * 100 : 0
                    const width = duration.value
                      ? ((segment.end - segment.start) / duration.value) * 100
                      : 100
                    return (
                      <div
                        key={i}
                        className="absolute inset-y-0 border-r border-[var(--wimp-border-strong)] bg-[var(--wimp-surface-2)]"
                        style={{ left: `${left}%`, width: `${width}%` }}
                      >
                        <span className="absolute left-1.5 top-1/2 -translate-y-1/2 font-mono text-[10px] text-[var(--wimp-text-3)]">
                          {i + 1}
                        </span>
                      </div>
                    )
                  })}
                  {stills.value.map((still) => {
                    const marker = videoSegments.value[still.after]
                    const at = marker && duration.value ? (marker.end / duration.value) * 100 : 0
                    return (
                      <div
                        key={still.id}
                        className="absolute inset-y-1 w-1.5 rounded-full bg-[var(--wimp-ok)]"
                        style={{ left: `calc(${at}% - 3px)` }}
                        title="Still"
                      />
                    )
                  })}
                  {cuts.value.map((cut) => (
                    <div
                      key={cut}
                      className="absolute inset-y-0 w-0.5 bg-[var(--wimp-accent)]"
                      style={{
                        left: `${duration.value ? (cut / duration.value) * 100 : 0}%`,
                      }}
                    />
                  ))}
                  {duration.value > 0 && (
                    <div
                      className="pointer-events-none absolute inset-y-0 w-0.5 bg-[var(--wimp-text)]"
                      style={{ left: `${(time.value / duration.value) * 100}%` }}
                    />
                  )}
                </div>
                <input
                  type="range"
                  min={0}
                  max={duration.value || 0}
                  step={0.05}
                  value={time.value}
                  aria-label="Scrub"
                  disabled={!file.value}
                  className="input-slider w-full disabled:opacity-40"
                  onInput={(e) => {
                    const video = videoRef.current
                    if (video) video.currentTime = Number(e.currentTarget.value)
                  }}
                />
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={addCut}
                    disabled={!file.value}
                    className="btn-premium btn-premium-secondary disabled:opacity-40"
                  >
                    Cut at playhead
                  </button>
                  <button
                    onClick={detect}
                    disabled={busy.value !== "" || !file.value}
                    className="btn-premium btn-premium-secondary disabled:opacity-40"
                  >
                    Detect scenes
                  </button>
                  {cuts.value.length > 0 && (
                    <button
                      onClick={() => (cuts.value = [])}
                      className="btn-premium btn-premium-ghost ml-auto"
                    >
                      Clear cuts
                    </button>
                  )}
                </div>
              </div>
              <div className="space-y-3">
                <h2 className="wimp-section-title">Sections</h2>
                {!file.value && (
                  <div className="rounded-[8px] border border-dashed border-[var(--wimp-border)] bg-[var(--wimp-surface)] px-3 py-4 text-xs text-[var(--wimp-text-3)]">
                    Sections appear here after you open a video.
                  </div>
                )}
                {videoSegments.value.map((segment, i) => {
                  const here = stills.value.filter((s) => s.after === i)
                  return (
                    <div key={i} className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2 rounded-[8px] border border-[var(--wimp-border)] bg-[var(--wimp-surface)] px-3 py-2 text-xs">
                        <span className="font-medium text-[var(--wimp-text)]">#{i + 1}</span>
                        <span className="tabular-nums text-[var(--wimp-text-2)]">
                          {clock(segment.start)} – {clock(segment.end)}
                        </span>
                        <span className="text-[var(--wimp-text-3)]">
                          ({(segment.end - segment.start).toFixed(1)}s)
                        </span>
                        <button
                          onClick={() => pickStill(i)}
                          className="ml-auto rounded border border-[var(--wimp-border-strong)] px-2 py-1 font-medium hover:bg-[var(--wimp-surface-2)]"
                        >
                          + still after
                        </button>
                      </div>

                      {here.map((still) => (
                        <div
                          key={still.id}
                          className="ml-4 flex flex-wrap items-center gap-2 rounded-[8px] border border-[rgba(134,169,129,0.3)] bg-[rgba(134,169,129,0.08)] px-3 py-2 text-xs"
                        >
                          <StillThumb key={`${still.id}:${still.rev}`} blob={still.blob} />
                          <span className="font-medium text-[var(--wimp-ok)]">Still</span>
                          <label className="flex items-center gap-1 text-[var(--wimp-text-2)]">
                            <input
                              type="number"
                              min={0.5}
                              max={60}
                              step={0.5}
                              value={still.seconds}
                              aria-label="Seconds on screen"
                              className="input-premium !w-16 !min-h-7 !py-0.5 text-center text-xs"
                              onInput={(e) =>
                                patchStill(still.id, {
                                  seconds: Number(e.currentTarget.value) || 0.5,
                                })
                              }
                            />
                            s
                          </label>
                          <button
                            onClick={() => (editing.value = still)}
                            className="btn-premium btn-premium-secondary !min-h-7 !px-2 !py-1 text-[11px]"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => shiftStill(still, -1)}
                            className="px-1.5 text-[var(--wimp-text-2)] hover:text-[var(--wimp-text)]"
                            aria-label="Move earlier"
                          >
                            ‹
                          </button>
                          <button
                            onClick={() => shiftStill(still, 1)}
                            className="px-1.5 text-[var(--wimp-text-2)] hover:text-[var(--wimp-text)]"
                            aria-label="Move later"
                          >
                            ›
                          </button>
                          <button
                            onClick={() => removeStill(still.id)}
                            className="px-1.5 text-[var(--wimp-text-2)] hover:text-[var(--wimp-danger)]"
                            aria-label="Remove still"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  )
                })}
              </div>
              {busy.value && (
                <div className="space-y-1">
                  <div className="h-1 w-full overflow-hidden rounded bg-[var(--wimp-surface-3)]">
                    <div
                      className="h-full bg-[var(--wimp-accent)] transition-[width]"
                      style={{ width: `${Math.round(progress.value * 100)}%` }}
                    />
                  </div>
                  <p className="text-[11px] text-[var(--wimp-text-2)]">{busy.value}</p>
                </div>
              )}
              {error.value && <p className="text-xs text-[var(--wimp-danger)]">{error.value}</p>}
            </main>

            <aside className="wimp-inspector flex w-full shrink-0 flex-col border-t border-[var(--wimp-border)] bg-[var(--wimp-surface)] xl:w-[340px] xl:overflow-y-auto xl:border-l xl:border-t-0 wimp-scroll">
              <div className="premium-card space-y-3 p-4">
                <h2 className="wimp-section-title">Audio & captions</h2>

                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <label className="flex items-center gap-1 text-[var(--wimp-text-2)]">
                    Noise reduction
                    <select
                      aria-label="Noise reduction"
                      value={audio.value.denoise}
                      disabled={audio.value.aiDenoise}
                      onChange={(e) =>
                        patchAudio({ denoise: Number(e.currentTarget.value) as 0 | 1 | 2 })
                      }
                      className="select-premium !w-auto !min-h-7 !py-0.5 text-xs disabled:opacity-40"
                    >
                      <option value={0}>Off</option>
                      <option value={1}>Light</option>
                      <option value={2}>Strong</option>
                    </select>
                  </label>
                  <label className="flex items-center gap-1 text-[var(--wimp-text-2)]">
                    Voice chain
                    <select
                      aria-label="Voice chain"
                      value={audio.value.preset}
                      onChange={(e) => setPreset(e.currentTarget.value as VoicePreset)}
                      className="select-premium !w-auto !min-h-7 !py-0.5 text-xs"
                    >
                      {VOICE_PRESETS.map((preset) => (
                        <option key={preset.value} value={preset.value}>
                          {preset.label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <button
                    onClick={preview}
                    disabled={busy.value !== "" || !hasAudioProcessing(audio.value)}
                    className="btn-premium btn-premium-secondary disabled:opacity-40"
                  >
                    Preview 10s
                  </button>
                  <button
                    onClick={calibrate}
                    disabled={busy.value !== "" || !file.value}
                    className="btn-premium btn-premium-secondary disabled:opacity-40"
                  >
                    Calibrate
                  </button>
                  {calibration.value && (
                    <span className="text-[var(--wimp-text-3)]">
                      {calibration.value.noiseFloorDb != null
                        ? `Noise ${calibration.value.noiseFloorDb.toFixed(0)} dB · `
                        : ""}
                      {calibration.value.inputI.toFixed(1)} LUFS · peak{" "}
                      {calibration.value.inputTp.toFixed(1)} dB
                    </span>
                  )}
                </div>

                <details className="rounded-[8px] border border-[var(--wimp-border)] bg-[var(--wimp-bg)] p-2 text-xs">
                  <summary className="cursor-pointer font-medium text-[var(--wimp-text-2)]">
                    Advanced
                  </summary>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-xs">
                    <label className="flex items-center gap-1 text-[var(--wimp-text-2)]">
                      Strength
                      <select
                        aria-label="Voice strength"
                        value={audio.value.strength}
                        onChange={(e) =>
                          patchAudio({ strength: e.currentTarget.value as AudioStrength })
                        }
                        className="select-premium !w-auto !min-h-7 !py-0.5 text-xs"
                      >
                        <option value="light">Light</option>
                        <option value="medium">Medium</option>
                        <option value="strong">Strong</option>
                      </select>
                    </label>
                    <label className="flex items-center gap-1 text-[var(--wimp-text-2)]">
                      Loudness
                      <select
                        aria-label="Loudness target"
                        value={audio.value.loudness}
                        onChange={(e) =>
                          patchAudio({ loudness: e.currentTarget.value as LoudnessTarget })
                        }
                        className="select-premium !w-auto !min-h-7 !py-0.5 text-xs"
                      >
                        <option value="off">Off</option>
                        <option value="limit">Limiter only</option>
                        <option value="-16">-16 LUFS</option>
                        <option value="-14">-14 LUFS</option>
                        <option value="-12">-12 LUFS</option>
                      </select>
                    </label>
                    <label className="flex items-center gap-1 text-[var(--wimp-text-2)]">
                      <input
                        type="checkbox"
                        checked={audio.value.aiDenoise}
                        onChange={(e) =>
                          patchAudio({
                            aiDenoise: e.currentTarget.checked,
                            denoise: e.currentTarget.checked ? 0 : audio.value.denoise,
                          })
                        }
                        title="First run downloads a 33 MB model"
                      />
                      DeepFilterNet3 (AI)
                    </label>
                    <label className="flex items-center gap-1 text-[var(--wimp-text-2)]">
                      <input
                        type="checkbox"
                        checked={audio.value.compressor}
                        onChange={(e) =>
                          patchAudio({
                            compressor: e.currentTarget.checked,
                            serial: e.currentTarget.checked ? audio.value.serial : false,
                          })
                        }
                      />
                      Compressor
                    </label>
                    <label className="flex items-center gap-1 text-[var(--wimp-text-2)]">
                      <input
                        type="checkbox"
                        checked={audio.value.serial}
                        disabled={!audio.value.compressor}
                        onChange={(e) =>
                          patchAudio({ serial: e.currentTarget.checked, compressor: true })
                        }
                      />
                      Second compressor
                    </label>
                    {AUDIO_TOGGLES.map(({ key, label }) => (
                      <label
                        key={key}
                        className="flex items-center gap-1 text-[var(--wimp-text-2)]"
                      >
                        <input
                          type="checkbox"
                          checked={audio.value[key]}
                          onChange={(e) =>
                            patchAudio({
                              [key]: e.currentTarget.checked,
                            } as Partial<AudioSettings>)
                          }
                        />
                        {label}
                      </label>
                    ))}
                  </div>
                </details>

                {previewUrl.value && <audio controls src={previewUrl.value} className="w-full" />}

                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <button
                    onClick={transcribe}
                    disabled={busy.value !== ""}
                    className="btn-premium btn-premium-secondary disabled:opacity-40"
                  >
                    Transcribe
                  </button>
                  <span className="text-[var(--wimp-text-3)]">
                    {words.value.length > 0
                      ? `${words.value.length} words · ${removed.value.length} removed`
                      : "first run downloads ~80 MB"}
                  </span>
                  {words.value.length > 0 && (
                    <button
                      onClick={() => (removed.value = findFillers(words.value))}
                      className="px-2 py-1 text-[var(--wimp-text-2)] hover:text-[var(--wimp-text)]"
                    >
                      Re-mark fillers
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <label className="flex items-center gap-1 text-[var(--wimp-text-2)]">
                    Min pause
                    <input
                      type="number"
                      min={0.3}
                      max={5}
                      step={0.1}
                      value={minPause.value}
                      aria-label="Minimum pause seconds"
                      className="input-premium !w-16 !min-h-7 !py-0.5 text-center text-xs"
                      onInput={(e) => (minPause.value = Number(e.currentTarget.value) || 0.7)}
                    />
                    s
                  </label>
                  <button
                    onClick={detectPauses}
                    disabled={busy.value !== ""}
                    className="btn-premium btn-premium-secondary disabled:opacity-40"
                  >
                    Find pauses
                  </button>
                  {pauses.value.length > 0 && (
                    <button
                      onClick={() => (pauses.value = [])}
                      className="px-2 py-1 text-[var(--wimp-text-2)] hover:text-[var(--wimp-text)]"
                    >
                      Clear {pauses.value.length} pause(s)
                    </button>
                  )}
                </div>

                {words.value.length > 0 && (
                  <div className="wimp-scroll max-h-32 overflow-y-auto rounded-[8px] border border-[var(--wimp-border)] bg-[var(--wimp-bg)] p-2 text-xs leading-6">
                    {words.value.map((word, i) => (
                      <button
                        key={`${i}:${word.start}`}
                        onClick={() => toggleWord(i)}
                        title={`${word.start.toFixed(2)}s – ${word.end.toFixed(2)}s`}
                        className={`mr-1 rounded px-1 ${
                          removedSet.value.has(i)
                            ? "text-[var(--wimp-danger)] line-through"
                            : "text-[var(--wimp-text)] hover:bg-[var(--wimp-surface-3)]"
                        }`}
                      >
                        {word.text}
                      </button>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <label className="flex items-center gap-1 text-[var(--wimp-text-2)]">
                    <input
                      type="checkbox"
                      checked={captionsOn.value}
                      onChange={(e) => (captionsOn.value = e.currentTarget.checked)}
                    />
                    Burn in captions
                  </label>
                  {captionCues.value.length > 0 && (
                    <>
                      <span className="text-[var(--wimp-text-3)]">
                        {captionCues.value.length} cue(s)
                      </span>
                      <button
                        onClick={() => downloadText(toSrt(captionCues.value), "wimp-captions.srt")}
                        className="btn-premium btn-premium-secondary !min-h-7 !px-2 !py-1 text-[11px]"
                      >
                        Download .srt
                      </button>
                    </>
                  )}
                  {captionsEdited.value && (
                    <button
                      onClick={regenerateCaptions}
                      className="px-2 py-1 text-[var(--wimp-text-2)] hover:text-[var(--wimp-text)]"
                    >
                      Regenerate from transcript
                    </button>
                  )}
                </div>

                {captions.value.length > 0 && (
                  <div className="wimp-scroll max-h-48 space-y-1 overflow-y-auto rounded-[8px] border border-[var(--wimp-border)] bg-[var(--wimp-bg)] p-2">
                    {captions.value.map((cue, i) => (
                      <div key={`${i}:${cue.start}`} className="flex flex-wrap items-center gap-2">
                        <span className="w-20 shrink-0 text-[10px] tabular-nums text-[var(--wimp-text-3)]">
                          {clock(cue.start)}
                        </span>
                        <input
                          value={cue.text}
                          aria-label={`Caption ${i + 1}`}
                          onInput={(e) => editCue(i, e.currentTarget.value)}
                          className="input-premium min-w-0 flex-1 !min-h-7 !py-1 text-xs"
                        />
                        <button
                          onClick={() => splitCue(i)}
                          aria-label={`Split caption ${i + 1}`}
                          className="btn-premium btn-premium-secondary !min-h-7 !px-2 !py-1 text-[11px]"
                        >
                          Split
                        </button>
                        <button
                          onClick={() => mergeCue(i)}
                          disabled={i === captions.value.length - 1}
                          aria-label={`Merge caption ${i + 1} with next`}
                          className="btn-premium btn-premium-secondary !min-h-7 !px-2 !py-1 text-[11px] disabled:opacity-30"
                        >
                          Merge
                        </button>
                        <button
                          onClick={() => deleteCue(i)}
                          aria-label={`Delete caption ${i + 1}`}
                          className="px-2 py-1.5 text-[var(--wimp-text-2)] hover:text-[var(--wimp-danger)]"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="text-[var(--wimp-text-3)]">Translate</span>
                  <select
                    aria-label="Caption source language"
                    value={sourceLang.value}
                    onChange={(e) => {
                      sourceLang.value = e.currentTarget.value as LanguageCode
                      const allowed = targetsFor(sourceLang.value)
                      if (!allowed.includes(targetLang.value)) targetLang.value = allowed[0]
                    }}
                    className="select-premium !w-auto !min-h-7 !py-0.5 text-xs"
                  >
                    {LANGUAGES.map((language) => (
                      <option key={language.code} value={language.code}>
                        {language.name}
                      </option>
                    ))}
                  </select>
                  <span className="text-[var(--wimp-text-3)]">→</span>
                  <select
                    aria-label="Caption target language"
                    value={targetLang.value}
                    onChange={(e) => (targetLang.value = e.currentTarget.value as LanguageCode)}
                    className="select-premium !w-auto !min-h-7 !py-0.5 text-xs"
                  >
                    {LANGUAGES.filter((language) =>
                      targetsFor(sourceLang.value).includes(language.code),
                    ).map((language) => (
                      <option key={language.code} value={language.code}>
                        {language.name}
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={translate}
                    disabled={busy.value !== "" || captions.value.length === 0}
                    className="btn-premium btn-premium-secondary disabled:opacity-40"
                  >
                    Translate
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="text-[var(--wimp-text-3)]">Caption style</span>
                  <select
                    aria-label="Caption size"
                    value={capSize.value}
                    onChange={(e) =>
                      (capSize.value = e.currentTarget.value as "small" | "medium" | "large")
                    }
                    className="select-premium !w-auto !min-h-7 !py-0.5 text-xs"
                  >
                    <option value="small">Small</option>
                    <option value="medium">Medium</option>
                    <option value="large">Large</option>
                  </select>
                  <select
                    aria-label="Caption position"
                    value={capPos.value}
                    onChange={(e) => (capPos.value = e.currentTarget.value as "bottom" | "top")}
                    className="select-premium !w-auto !min-h-7 !py-0.5 text-xs"
                  >
                    <option value="bottom">Bottom</option>
                    <option value="top">Top</option>
                  </select>
                </div>
              </div>
              <div className="premium-card space-y-3 p-4">
                <h2 className="wimp-section-title">Effects</h2>
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <label className="flex items-center gap-1 text-[var(--wimp-text-2)]">
                    Camera
                    <select
                      aria-label="Camera motion"
                      value={motion.value}
                      onChange={(e) => (motion.value = e.currentTarget.value as MotionPreset)}
                      className="select-premium !w-auto !min-h-7 !py-0.5 text-xs"
                    >
                      {MOTION_PRESETS.map((preset) => (
                        <option key={preset.value} value={preset.value}>
                          {preset.label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="flex items-center gap-1 text-[var(--wimp-text-2)]">
                    Mood
                    <select
                      aria-label="Video mood"
                      value={mood.value}
                      onChange={(e) => (mood.value = e.currentTarget.value as MoodPreset)}
                      className="select-premium !w-auto !min-h-7 !py-0.5 text-xs"
                    >
                      {MOOD_PRESETS.map((preset) => (
                        <option key={preset.value} value={preset.value}>
                          {preset.label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="flex items-center gap-1 text-[var(--wimp-text-2)]">
                    Sound bed
                    <select
                      aria-label="Sound bed"
                      value={sound.value}
                      onChange={(e) => (sound.value = e.currentTarget.value as SoundPreset)}
                      className="select-premium !w-auto !min-h-7 !py-0.5 text-xs"
                    >
                      {SOUND_PRESETS.map((preset) => (
                        <option key={preset.value} value={preset.value}>
                          {preset.label}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="text-[var(--wimp-text-3)]">Snippet</span>
                  <select
                    aria-label="Sound snippet"
                    value={sfxPreset.value}
                    onChange={(e) => (sfxPreset.value = e.currentTarget.value as SfxPreset)}
                    className="select-premium !w-auto !min-h-7 !py-0.5 text-xs"
                  >
                    {SFX_PRESETS.map((preset) => (
                      <option key={preset.value} value={preset.value}>
                        {preset.label} ({preset.seconds}s)
                      </option>
                    ))}
                  </select>
                  <button onClick={addSfx} className="btn-premium btn-premium-secondary">
                    Add at {clock(time.value)}
                  </button>
                  {sfx.value.length > 0 && (
                    <span className="text-[var(--wimp-text-3)]">{sfx.value.length} snippet(s)</span>
                  )}
                </div>

                {sfx.value.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {sfx.value.map((cue) => (
                      <button
                        key={cue.id}
                        onClick={() => removeSfx(cue.id)}
                        aria-label={`Remove ${sfxLabel(cue.preset)} snippet`}
                        className="rounded-[6px] border border-[var(--wimp-border-strong)] px-2 py-1 text-[10px] font-medium text-[var(--wimp-text-2)] hover:border-[rgba(219,122,103,0.45)] hover:text-[var(--wimp-danger)]"
                      >
                        {sfxLabel(cue.preset)} · {clock(mapSourceTime(plan.value, cue.at))} ×
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div className="premium-card flex flex-wrap items-center gap-3 p-4">
                <label className="flex items-center gap-1 text-xs text-[var(--wimp-text-2)]">
                  Size
                  <select
                    aria-label="Export resolution"
                    value={outHeight.value}
                    onChange={(e) =>
                      (outHeight.value = Number(e.currentTarget.value) as 0 | 720 | 1080)
                    }
                    className="select-premium !w-auto !min-h-7 !py-0.5 text-xs"
                  >
                    <option value={0}>Source</option>
                    <option value={1080}>1080p</option>
                    <option value={720}>720p</option>
                  </select>
                </label>
                <label className="flex items-center gap-1 text-xs text-[var(--wimp-text-2)]">
                  Quality
                  <select
                    aria-label="Export quality"
                    value={crf.value}
                    onChange={(e) => (crf.value = Number(e.currentTarget.value))}
                    className="select-premium !w-auto !min-h-7 !py-0.5 text-xs"
                  >
                    <option value={18}>High</option>
                    <option value={20}>Balanced</option>
                    <option value={23}>Small</option>
                  </select>
                </label>
                <label className="flex items-center gap-1 text-xs text-[var(--wimp-text-2)]">
                  <input
                    type="checkbox"
                    checked={vertical.value}
                    onChange={(e) => (vertical.value = e.currentTarget.checked)}
                  />
                  Vertical 9:16
                </label>
                <span className="text-xs text-[var(--wimp-text-2)]">
                  {plan.value.length} part(s) · {clock(outputLength.value)}
                  {outputLength.value < totalLength(timeline.value) - 0.05
                    ? ` (${clock(totalLength(timeline.value) - outputLength.value)} cut)`
                    : ""}
                </span>
                <button
                  onClick={exportAll}
                  disabled={busy.value !== "" || plan.value.length === 0}
                  className="btn-premium btn-premium-primary disabled:opacity-40"
                >
                  Export full video
                </button>
                <button
                  onClick={exportParts}
                  disabled={busy.value !== "" || videoSegments.value.length === 0}
                  className="btn-premium btn-premium-secondary disabled:opacity-40"
                >
                  Export sections
                </button>
              </div>
            </aside>
          </div>
        </div>
      </div>

      {recordOpen.value && (
        <VideoCapture
          onCapture={(picked) => loadFile(picked)}
          onClose={() => (recordOpen.value = false)}
        />
      )}

      {editing.value && (
        <StillEditor
          png={editing.value.blob}
          onDone={(png) => {
            const target = editing.value
            if (target) patchStill(target.id, { blob: png, ext: "png" })
            editing.value = null
          }}
          onCancel={() => (editing.value = null)}
        />
      )}
    </div>
  )
}

const totalLength = (timeline: Segment[]): number =>
  timeline.reduce((sum, s) => sum + (s.kind === "video" ? s.end - s.start : s.seconds), 0)
