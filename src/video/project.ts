import type {
  AudioSettings,
  CaptionStyle,
  Cue,
  EffectsSettings,
  OutputSettings,
  Range,
  SfxPreset,
  SoundCue,
  Word,
} from "./types"
import { AUDIO_PRESETS, DEFAULT_AUDIO } from "./audio-chain"
import { MOOD_PRESETS, MOTION_PRESETS, SFX_PRESETS, SOUND_PRESETS } from "./effects"
import { LANGUAGES, type LanguageCode } from "./translate"

/** JSON project: the video itself is not embedded, only the edits. */
export interface VideoProject {
  version: 1
  savedAt: string
  cuts: number[]
  stills: { png: string; ext: string; seconds: number; after: number }[]
  audio: AudioSettings
  output: OutputSettings
  captionStyle: CaptionStyle
  effects: EffectsSettings
  minPause: number
  pauses: Range[]
  words: Word[]
  removed: number[]
  captions: Cue[]
  captionsEdited: boolean
  sourceLang: LanguageCode
  targetLang: LanguageCode
}

export interface ProjectInput {
  cuts: number[]
  stills: { blob: Blob; ext: string; seconds: number; after: number }[]
  audio: AudioSettings
  output: OutputSettings
  captionStyle: CaptionStyle
  effects: EffectsSettings
  minPause: number
  pauses: Range[]
  words: Word[]
  removed: number[]
  captions: Cue[]
  captionsEdited: boolean
  sourceLang: LanguageCode
  targetLang: LanguageCode
}

const blobToDataUrl = (blob: Blob): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error ?? new Error("Could not read still"))
    reader.readAsDataURL(blob)
  })

export async function serializeProject(input: ProjectInput): Promise<string> {
  const stills = await Promise.all(
    input.stills.map(async (still) => ({
      png: await blobToDataUrl(still.blob),
      ext: still.ext,
      seconds: still.seconds,
      after: still.after,
    })),
  )
  const project: VideoProject = {
    version: 1,
    savedAt: new Date().toISOString(),
    ...input,
    stills,
  }
  return JSON.stringify(project)
}

const isNum = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value)

const numList = (value: unknown): number[] => (Array.isArray(value) ? value.filter(isNum) : [])

const ranges = (value: unknown): Range[] =>
  Array.isArray(value)
    ? value
        .filter((r) => r && isNum(r.start) && isNum(r.end) && r.end > r.start)
        .map((r) => ({ start: r.start, end: r.end }))
    : []

const words = (value: unknown): Word[] =>
  Array.isArray(value)
    ? value
        .filter((w) => w && typeof w.text === "string" && isNum(w.start) && isNum(w.end))
        .map((w) => ({ text: w.text, start: w.start, end: w.end }))
    : []

const cues = (value: unknown): Cue[] =>
  Array.isArray(value)
    ? value
        .filter(
          (c) =>
            c && typeof c.text === "string" && isNum(c.start) && isNum(c.end) && c.end > c.start,
        )
        .map((c) => ({ text: c.text, start: c.start, end: c.end }))
    : []

const stills = (value: unknown): VideoProject["stills"] =>
  Array.isArray(value)
    ? value
        .filter(
          (s) =>
            s &&
            typeof s.png === "string" &&
            s.png.startsWith("data:image/") &&
            typeof s.ext === "string" &&
            isNum(s.seconds) &&
            isNum(s.after),
        )
        .map((s) => ({
          png: s.png,
          ext: s.ext,
          seconds: Math.max(0.5, s.seconds),
          after: Math.max(0, Math.round(s.after)),
        }))
    : []

const language = (value: unknown, fallback: LanguageCode): LanguageCode =>
  LANGUAGES.some((l) => l.code === value) ? (value as LanguageCode) : fallback

const output = (value: unknown): OutputSettings => {
  const data = (value ?? {}) as Partial<OutputSettings>
  return {
    height: data.height === 720 || data.height === 1080 ? data.height : 0,
    crf: isNum(data.crf) ? Math.min(28, Math.max(14, data.crf)) : 20,
    vertical: data.vertical === true,
  }
}

const captionStyle = (value: unknown): CaptionStyle => {
  const data = (value ?? {}) as Partial<CaptionStyle>
  return {
    size: data.size === "small" || data.size === "large" ? data.size : "medium",
    position: data.position === "top" ? "top" : "bottom",
  }
}

/** New `audio` object, or the old top-level `denoise` + `voice` boolean. */
const audioSettings = (value: unknown, legacy: Record<string, unknown>): AudioSettings => {
  if (!value) {
    const denoise = legacy.denoise === 1 || legacy.denoise === 2 ? legacy.denoise : 0
    if (legacy.voice === true) return { ...AUDIO_PRESETS.clean, denoise: denoise || 1 }
    return { ...DEFAULT_AUDIO, denoise }
  }

  const data = value as Partial<AudioSettings>
  const old = value as Record<string, unknown>
  const preset =
    data.preset === "clean" ||
    data.preset === "podcast" ||
    data.preset === "broadcast" ||
    data.preset === "studio"
      ? data.preset
      : "off"
  const base = AUDIO_PRESETS[preset]
  const bool = (field: unknown, fallback: boolean): boolean =>
    typeof field === "boolean" ? field : fallback

  // Old projects had one EQ switch and one compression mode; split them into
  // the per-stage toggles.
  const legacyEq = typeof old.eq === "boolean" ? old.eq : null
  const legacyCompression =
    old.compression === "single" || old.compression === "serial" ? old.compression : null

  return {
    aiDenoise: bool(data.aiDenoise, base.aiDenoise),
    denoise: data.denoise === 1 || data.denoise === 2 ? data.denoise : base.denoise,
    preset,
    strength:
      data.strength === "light" || data.strength === "strong" ? data.strength : base.strength,
    roomTamer: bool(data.roomTamer, base.roomTamer),
    gate: bool(data.gate, base.gate),
    highpass: bool(data.highpass, legacyEq ?? base.highpass),
    mudCut: bool(data.mudCut, legacyEq ?? base.mudCut),
    compressor: bool(data.compressor, legacyCompression != null ? true : base.compressor),
    serial: bool(data.serial, legacyCompression === "serial" ? true : base.serial),
    deEsser: bool(data.deEsser, base.deEsser),
    presence: bool(data.presence, base.presence),
    air: bool(data.air, data.presence === true ? true : base.air),
    saturation: bool(data.saturation, base.saturation),
    loudness:
      data.loudness === "limit" ||
      data.loudness === "-16" ||
      data.loudness === "-14" ||
      data.loudness === "-12"
        ? data.loudness
        : base.loudness,
  }
}

const pick = <T extends string>(value: unknown, list: { value: T }[], fallback: T): T =>
  list.some((p) => p.value === value) ? (value as T) : fallback

const effects = (value: unknown): EffectsSettings => {
  const data = (value ?? {}) as Partial<EffectsSettings>
  return {
    motion: pick(data.motion, MOTION_PRESETS, "none"),
    mood: pick(data.mood, MOOD_PRESETS, "none"),
    sound: pick(data.sound, SOUND_PRESETS, "none"),
    sfx: soundCues(data.sfx),
  }
}

const soundCues = (value: unknown): SoundCue[] =>
  Array.isArray(value)
    ? value
        .filter(
          (cue) =>
            cue &&
            typeof cue.id === "string" &&
            isNum(cue.at) &&
            SFX_PRESETS.some((preset) => preset.value === cue.preset),
        )
        .map((cue) => ({
          id: cue.id,
          at: Math.max(0, cue.at),
          preset: cue.preset as SfxPreset,
        }))
    : []

export function parseProject(text: string): VideoProject {
  const data = JSON.parse(text) as Partial<VideoProject>
  if (data.version !== 1) throw new Error("Unsupported project file")

  return {
    version: 1,
    savedAt: typeof data.savedAt === "string" ? data.savedAt : new Date().toISOString(),
    cuts: numList(data.cuts),
    stills: stills(data.stills),
    audio: audioSettings(data.audio, data as Record<string, unknown>),
    output: output(data.output),
    captionStyle: captionStyle(data.captionStyle),
    effects: effects(data.effects),
    minPause: isNum(data.minPause) ? Math.min(5, Math.max(0.3, data.minPause)) : 0.7,
    pauses: ranges(data.pauses),
    words: words(data.words),
    removed: numList(data.removed),
    captions: cues(data.captions),
    captionsEdited: data.captionsEdited === true,
    sourceLang: language(data.sourceLang, "en"),
    targetLang: language(data.targetLang, "es"),
  }
}

export async function dataUrlToBlob(url: string): Promise<Blob> {
  const response = await fetch(url)
  if (!response.ok) throw new Error("Could not read a still from the project")
  return response.blob()
}
