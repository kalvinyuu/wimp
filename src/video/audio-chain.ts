import type {
  AudioCalibration,
  AudioSettings,
  AudioStrength,
  LoudnessTarget,
  VoicePreset,
} from "./types"

const BASE: AudioSettings = {
  aiDenoise: false,
  denoise: 0,
  preset: "off",
  strength: "light",
  roomTamer: false,
  gate: false,
  highpass: false,
  mudCut: false,
  compressor: false,
  serial: false,
  deEsser: false,
  presence: false,
  air: false,
  saturation: false,
  loudness: "off",
}

export const AUDIO_PRESETS: Record<VoicePreset, AudioSettings> = {
  off: { ...BASE },
  clean: {
    ...BASE,
    preset: "clean",
    denoise: 1,
    strength: "light",
    highpass: true,
    mudCut: true,
    compressor: true,
    presence: true,
    air: true,
    loudness: "-16",
  },
  podcast: {
    ...BASE,
    preset: "podcast",
    denoise: 2,
    strength: "medium",
    roomTamer: true,
    gate: true,
    highpass: true,
    mudCut: true,
    compressor: true,
    serial: true,
    deEsser: true,
    presence: true,
    air: true,
    saturation: true,
    loudness: "-14",
  },
  broadcast: {
    ...BASE,
    preset: "broadcast",
    denoise: 2,
    strength: "strong",
    roomTamer: true,
    gate: true,
    highpass: true,
    mudCut: true,
    compressor: true,
    serial: true,
    deEsser: true,
    presence: true,
    air: true,
    saturation: true,
    loudness: "-14",
  },
  studio: {
    ...BASE,
    preset: "studio",
    aiDenoise: true,
    denoise: 0,
    strength: "medium",
    highpass: true,
    mudCut: true,
    compressor: true,
    serial: true,
    deEsser: true,
    presence: true,
    air: true,
    saturation: true,
    loudness: "-14",
  },
}

export const VOICE_PRESETS: { value: VoicePreset; label: string }[] = [
  { value: "off", label: "Off" },
  { value: "clean", label: "Clean" },
  { value: "podcast", label: "Podcast" },
  { value: "broadcast", label: "Broadcast" },
  { value: "studio", label: "Studio (AI)" },
]

export const DEFAULT_AUDIO: AudioSettings = { ...BASE }

export const applyPreset = (preset: VoicePreset): AudioSettings => ({
  ...AUDIO_PRESETS[preset],
})

export const hasAudioProcessing = (settings: AudioSettings): boolean =>
  settings.aiDenoise ||
  settings.denoise > 0 ||
  settings.roomTamer ||
  settings.gate ||
  settings.highpass ||
  settings.mudCut ||
  settings.compressor ||
  settings.serial ||
  settings.deEsser ||
  settings.presence ||
  settings.air ||
  settings.saturation ||
  settings.loudness !== "off"

export const needsCalibration = (settings: AudioSettings): boolean =>
  settings.denoise > 0 || settings.gate

const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value))

const dbToLinear = (db: number): number => 10 ** (db / 20)

const denoiseFilter = (nf: number, strength: boolean): string =>
  strength ? `afftdn=nf=${nf}:nr=20:tn=1,anlmdn=s=0.0001` : `afftdn=nf=${nf}:nr=10:tn=1`

const COMPRESSION: Record<AudioStrength, { fast: string; slow: string }> = {
  light: {
    fast: "acompressor=threshold=-22dB:ratio=2.5:attack=8:release=90",
    slow: "acompressor=threshold=-14dB:ratio=1.5:attack=30:release=300",
  },
  medium: {
    fast: "acompressor=threshold=-20dB:ratio=3:attack=5:release=80",
    slow: "acompressor=threshold=-12dB:ratio=2:attack=25:release=250",
  },
  strong: {
    fast: "acompressor=threshold=-18dB:ratio=3.5:attack=4:release=70",
    slow: "acompressor=threshold=-10dB:ratio=2.5:attack=20:release=220",
  },
}

const DEESSER: Record<AudioStrength, number> = { light: 0.35, medium: 0.5, strong: 0.65 }
const SATURATION: Record<AudioStrength, { amount: number; drive: number }> = {
  light: { amount: 0.15, drive: 5 },
  medium: { amount: 0.25, drive: 6 },
  strong: { amount: 0.35, drive: 7 },
}

/** Linear gate threshold, 8 dB above the measured room tone. */
export function gateThreshold(
  settings: AudioSettings,
  calibration?: AudioCalibration | null,
): number {
  const floor = calibration?.noiseFloorDb
  if (floor == null) return 0.02
  return Number(clamp(dbToLinear(floor + 8), 0.003, 0.1).toFixed(4))
}

function loudnessFilter(target: LoudnessTarget): string {
  if (target === "off") return ""
  if (target === "limit") return "alimiter=limit=0.841:level=false"
  // Single-pass at the end of the chain: it measures the processed audio, so
  // compression/saturation cannot throw the target off.
  return `loudnorm=I=${target}:TP=-1.5:LRA=11`
}

/**
 * The voice chain, in order. It is applied once after the timeline is joined,
 * so compression and loudness do not restart at every cut.
 */
export function buildAudioChain(
  settings: AudioSettings,
  calibration?: AudioCalibration | null,
): string {
  if (!hasAudioProcessing(settings)) return ""

  const strength = settings.strength
  const nf =
    calibration?.noiseFloorDb != null ? Math.round(clamp(calibration.noiseFloorDb, -80, -20)) : -25
  const parts: string[] = []

  if (settings.denoise > 0 && !settings.aiDenoise) {
    parts.push(denoiseFilter(nf, settings.denoise === 2))
  }
  if (settings.roomTamer) {
    // dialoguenhance collapses to the centre channel; restore stereo before the
    // dynamics so loudnorm is not thrown off by a mono-to-stereo upmix later.
    parts.push(
      "dialoguenhance=original=0.25:enhance=1:voice=2",
      "pan=stereo|c0=c0|c1=c0",
      "aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo",
    )
  }
  if (settings.gate) {
    parts.push(
      `agate=threshold=${gateThreshold(settings, calibration)}:ratio=2:range=0.08:attack=10:release=250`,
    )
  }
  if (settings.highpass) parts.push("highpass=f=90")
  if (settings.mudCut) parts.push("equalizer=f=250:t=q:w=1:g=-3")

  if (settings.compressor) {
    parts.push(COMPRESSION[strength].fast)
    if (settings.serial) parts.push(COMPRESSION[strength].slow)
  }

  if (settings.deEsser) parts.push(`deesser=i=${DEESSER[strength]}:m=0.5:f=0.5`)
  if (settings.presence) parts.push("equalizer=f=3500:t=q:w=1:g=1.5")
  if (settings.air) parts.push("treble=g=1.5:f=10000")
  if (settings.saturation) {
    const { amount, drive } = SATURATION[strength]
    parts.push(
      `aexciter=amount=${amount}:drive=${drive}:freq=7500:ceil=12000`,
      "asoftclip=type=tanh:threshold=0.75",
    )
  }

  const loudness = loudnessFilter(settings.loudness)
  if (loudness) parts.push(loudness)

  return parts.filter(Boolean).join(",")
}

const numeric = (value: unknown): number | null => {
  const number = Number(value)
  return Number.isFinite(number) ? number : null
}

/** Pull loudnorm's `print_format=json` block out of ffmpeg's stderr. */
export function parseLoudnorm(log: string): Omit<AudioCalibration, "noiseFloorDb"> | null {
  const start = log.lastIndexOf("{")
  const end = log.lastIndexOf("}")
  if (start < 0 || end <= start) return null

  try {
    const data = JSON.parse(log.slice(start, end + 1)) as Record<string, unknown>
    const inputI = numeric(data.input_i)
    const inputTp = numeric(data.input_tp)
    const inputLra = numeric(data.input_lra)
    const inputThresh = numeric(data.input_thresh)
    const offset = numeric(data.target_offset)
    if (inputI == null || inputTp == null || inputLra == null || inputThresh == null) {
      return null
    }
    return { inputI, inputTp, inputLra, inputThresh, offset: offset ?? 0 }
  } catch {
    return null
  }
}

/** `volumedetect`'s mean level, used as the room-tone estimate. */
export function parseNoiseFloor(log: string): number | null {
  const match = /mean_volume:\s*(-?[\d.]+) dB/.exec(log)
  return match ? Number(match[1]) : null
}
