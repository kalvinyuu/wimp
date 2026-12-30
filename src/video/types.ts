/** A slice of the source video, in seconds. */
export interface VideoSegment {
  kind: "video"
  start: number
  end: number
}

/** A still held on screen for `seconds`. No image-editor types leak in here. */
export interface StillSegment {
  kind: "still"
  png: Blob
  /** File extension for the temp write into ffmpeg's MEMFS. */
  ext: string
  seconds: number
}

export type Segment = VideoSegment | StillSegment

export interface MediaInfo {
  duration: number
  width: number
  height: number
  fps: number
  hasAudio: boolean
  /** 1 or 2; used to force a stereo chain before loudnorm. */
  audioChannels: 1 | 2
}

/** A transcribed word, in source-video seconds. */
export interface Word {
  text: string
  start: number
  end: number
}

/** One caption line, in the seconds of the timeline it will be shown in. */
export interface Cue {
  text: string
  start: number
  end: number
}

/** A span of the source video, in seconds. */
export interface Range {
  start: number
  end: number
}

/** Which preset the advanced switches started from. */
export type VoicePreset = "off" | "clean" | "podcast" | "broadcast" | "studio"
export type AudioStrength = "light" | "medium" | "strong"
export type LoudnessTarget = "off" | "limit" | "-16" | "-14" | "-12"

export interface AudioSettings {
  /** AI speech enhancement; replaces the ffmpeg denoiser when on. */
  aiDenoise: boolean
  /** Index into the denoise presets; 0 is off. */
  denoise: 0 | 1 | 2
  /** Shortcut that fills the stage flags below; the flags are authoritative. */
  preset: VoicePreset
  strength: AudioStrength
  roomTamer: boolean
  gate: boolean
  highpass: boolean
  mudCut: boolean
  compressor: boolean
  /** Second, slower compressor in series. */
  serial: boolean
  deEsser: boolean
  presence: boolean
  air: boolean
  saturation: boolean
  loudness: LoudnessTarget
}

/** Measured on the source once, then reused for preview and export. */
export interface AudioCalibration {
  noiseFloorDb: number | null
  inputI: number
  inputTp: number
  inputLra: number
  inputThresh: number
  offset: number
}

export interface OutputSettings {
  /** 0 keeps the source height; 720/1080 scale to that height. */
  height: 0 | 720 | 1080
  crf: number
  /** 9:16 with a blurred fill behind the fitted frame. */
  vertical: boolean
}

export interface CaptionStyle {
  size: "small" | "medium" | "large"
  position: "bottom" | "top"
}

export type MotionPreset =
  | "none"
  | "zoom-in"
  | "zoom-out"
  | "pan-left"
  | "pan-right"
  | "shake"
  | "punch"

export type MoodPreset = "none" | "suspense" | "noir" | "film"

export type SoundPreset =
  | "none"
  | "drone"
  | "heartbeat"
  | "riser"
  | "upbeat"
  | "lofi"
  | "corporate"
  | "ticking"

export type SfxPreset =
  | "whoosh"
  | "pop"
  | "ding"
  | "cash"
  | "sparkle"
  | "impact"
  | "shutter"
  | "swell"

/** A one-shot sound placed at a source-time position. */
export interface SoundCue {
  id: string
  at: number
  preset: SfxPreset
}

export interface EffectsSettings {
  motion: MotionPreset
  mood: MoodPreset
  sound: SoundPreset
  sfx: SoundCue[]
}

export interface ExportOptions {
  audio?: AudioSettings
  /** From `analyzeAudio`; needed for the calibrated gate and two-pass loudness. */
  calibration?: AudioCalibration | null
  output?: OutputSettings
  captionStyle?: CaptionStyle
  effects?: EffectsSettings
  /** Source-time spans to cut out (filler words, pauses). */
  removed?: Range[]
  /** Already retimed to the output timeline. */
  captions?: Cue[]
}
