import type { EffectsSettings, MoodPreset, MotionPreset, SfxPreset, SoundPreset } from "./types"

export const MOTION_PRESETS: { value: MotionPreset; label: string }[] = [
  { value: "none", label: "None" },
  { value: "zoom-in", label: "Slow zoom in" },
  { value: "zoom-out", label: "Slow zoom out" },
  { value: "pan-left", label: "Pan left" },
  { value: "pan-right", label: "Pan right" },
  { value: "shake", label: "Handheld shake" },
  { value: "punch", label: "Punch in" },
]

export const MOOD_PRESETS: { value: MoodPreset; label: string }[] = [
  { value: "none", label: "None" },
  { value: "suspense", label: "Suspense" },
  { value: "noir", label: "Noir" },
  { value: "film", label: "Film grain" },
]

export const SOUND_PRESETS: { value: SoundPreset; label: string }[] = [
  { value: "none", label: "None" },
  { value: "drone", label: "Low drone" },
  { value: "heartbeat", label: "Heartbeat" },
  { value: "riser", label: "Riser" },
  { value: "upbeat", label: "Upbeat pad" },
  { value: "lofi", label: "Lo-fi pad" },
  { value: "corporate", label: "Corporate pad" },
  { value: "ticking", label: "Ticking clock" },
]

export interface SfxDefinition {
  value: SfxPreset
  label: string
  seconds: number
  /** `aevalsrc` expression, single-quoted at render time. */
  expr: string
  /** Extra filters after the source (bandpass, fades). */
  chain?: string
}

export const SFX_PRESETS: SfxDefinition[] = [
  {
    value: "whoosh",
    label: "Whoosh",
    seconds: 0.9,
    expr: "(random(0)*2-1)*exp(-7*abs(t-0.35))",
    chain: ",highpass=f=500,lowpass=f=6000,afade=t=in:st=0:d=0.05,afade=t=out:st=0.55:d=0.3",
  },
  { value: "pop", label: "Pop", seconds: 0.35, expr: "sin(2*PI*760*t)*exp(-65*t)" },
  {
    value: "ding",
    label: "Ding",
    seconds: 1.4,
    expr: "sin(2*PI*1046.5*t)*exp(-3.5*t)+0.5*sin(2*PI*1568*t)*exp(-4.5*t)",
  },
  {
    value: "cash",
    label: "Cash register",
    seconds: 0.7,
    expr: "(random(0)*2-1)*exp(-35*t)*0.5+sin(2*PI*1318.5*t)*exp(-7*t)*0.6",
    chain: ",highpass=f=300",
  },
  {
    value: "sparkle",
    label: "Sparkle",
    seconds: 1.2,
    expr: "sin(2*PI*(1400+500*sin(2*PI*9*t))*t)*exp(-3.5*t)*0.35",
  },
  {
    value: "impact",
    label: "Impact",
    seconds: 1.4,
    expr: "sin(2*PI*48*t)*exp(-8*t)*0.9+(random(0)*2-1)*exp(-24*t)*0.25",
    chain: ",lowpass=f=2000",
  },
  {
    value: "shutter",
    label: "Camera shutter",
    seconds: 0.4,
    expr: "(random(0)*2-1)*(exp(-100*t)+0.8*exp(-100*(t-0.13)*(t-0.13)))*0.5",
    chain: ",highpass=f=1000",
  },
  {
    value: "swell",
    label: "Swell",
    seconds: 1.6,
    expr: "0.2*(t/1.6)*sin(2*PI*(120+480*t/1.6)*t)",
  },
]

export const DEFAULT_EFFECTS: EffectsSettings = {
  motion: "none",
  mood: "none",
  sound: "none",
  sfx: [],
}

export const hasEffects = (effects: EffectsSettings): boolean =>
  effects.motion !== "none" ||
  effects.mood !== "none" ||
  effects.sound !== "none" ||
  effects.sfx.length > 0

const even = (n: number): number => Math.max(2, Math.round(n / 2) * 2)

/**
 * Camera move for one segment, applied after the frame is fitted to the output
 * size. `zoompan` handles the zoom presets; pan and shake crop a fixed inset and
 * move the window, which is much cheaper.
 */
export function motionFilter(
  motion: MotionPreset,
  seconds: number,
  fps: number,
  width: number,
  height: number,
): string {
  if (motion === "none") return ""

  const d = Math.max(0.1, seconds)
  const w = even(width)
  const h = even(height)
  const size = `${w}:${h}`
  const center = "x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'"

  switch (motion) {
    case "zoom-in":
      return `zoompan=z='min(1+0.12*in/(${fps}*${d}),1.12)':d=1:${center}:s=${w}x${h}:fps=${fps}`
    case "zoom-out":
      return `zoompan=z='max(1.12-0.12*in/(${fps}*${d}),1)':d=1:${center}:s=${w}x${h}:fps=${fps}`
    case "punch":
      return `zoompan=z='1+0.12*exp(-in/(${fps}*0.18))':d=1:${center}:s=${w}x${h}:fps=${fps}`
    case "pan-left":
      return `crop=w=${even(w / 1.1)}:h=${even(h / 1.1)}:x='(iw-ow)*t/${d}':y='(ih-oh)/2',scale=${size}`
    case "pan-right":
      return `crop=w=${even(w / 1.1)}:h=${even(h / 1.1)}:x='(iw-ow)*(1-t/${d})':y='(ih-oh)/2',scale=${size}`
    case "shake": {
      const dx = even(w * 0.012)
      const dy = even(h * 0.012)
      return (
        `crop=w=${even(w / 1.06)}:h=${even(h / 1.06)}:` +
        `x='(iw-ow)/2+sin(t*40)*${dx}':y='(ih-oh)/2+cos(t*37)*${dy}',scale=${size}`
      )
    }
  }
}

/** Colour grade applied to the joined video, before captions. */
export function moodFilter(mood: MoodPreset): string {
  switch (mood) {
    case "suspense":
      return "eq=contrast=1.18:saturation=0.75:brightness=-0.03,colorbalance=bs=0.12:bm=0.06,vignette=angle=PI/5"
    case "noir":
      return "hue=s=0,eq=contrast=1.25:brightness=-0.02,vignette=angle=PI/4.5"
    case "film":
      return "eq=contrast=1.08:saturation=0.85,noise=alls=6:allf=t"
    default:
      return ""
  }
}

/** Bed that runs for the whole timeline, mixed under the voice. */
export function soundFilter(sound: SoundPreset, seconds: number): string {
  if (sound === "none") return ""
  const d = Math.max(0.1, seconds).toFixed(3)

  switch (sound) {
    case "drone": {
      const expr = "0.045*(0.6+0.4*sin(2*PI*0.2*t))*(sin(2*PI*55*t)+0.5*sin(2*PI*110*t))"
      return `aevalsrc='${expr}|${expr}':s=48000:d=${d}`
    }
    case "heartbeat": {
      const expr =
        "0.4*(exp(-140*(t-floor(t))*(t-floor(t)))" +
        "+0.6*exp(-140*(t-floor(t)-0.3)*(t-floor(t)-0.3)))*sin(2*PI*48*t)"
      return `aevalsrc='${expr}|${expr}':s=48000:d=${d}`
    }
    case "riser": {
      const expr = `0.06*(t/${d})*sin(2*PI*(80+320*t/${d})*t)`
      return `aevalsrc='${expr}|${expr}':s=48000:d=${d}`
    }
    case "upbeat": {
      const expr =
        "0.05*(0.55+0.45*sin(2*PI*2*t))*(sin(2*PI*220*t)+0.5*sin(2*PI*277.18*t)+0.4*sin(2*PI*329.63*t))"
      return `aevalsrc='${expr}|${expr}':s=48000:d=${d}`
    }
    case "lofi": {
      const expr =
        "0.05*(0.7+0.3*sin(2*PI*0.13*t))*(sin(2*PI*110*t)+0.4*sin(2*PI*164.81*t)+0.25*sin(2*PI*220*t))"
      return `aevalsrc='${expr}|${expr}':s=48000:d=${d}`
    }
    case "corporate": {
      const expr =
        "0.045*(0.6+0.4*sin(2*PI*0.5*t))*(sin(2*PI*261.63*t)+0.5*sin(2*PI*329.63*t)+0.5*sin(2*PI*392*t))"
      return `aevalsrc='${expr}|${expr}':s=48000:d=${d}`
    }
    case "ticking": {
      const expr =
        "0.18*exp(-180*(t-floor(t))*(t-floor(t)))*sin(2*PI*1800*t)" +
        "+0.1*exp(-180*(t-floor(t)-0.5)*(t-floor(t)-0.5))*sin(2*PI*1500*t)"
      return `aevalsrc='${expr}|${expr}':s=48000:d=${d}`
    }
  }
}

/** One-shot sound, placed by `adelay` in the render graph. */
export function sfxFilter(preset: SfxPreset): string {
  const def = SFX_PRESETS.find((p) => p.value === preset) ?? SFX_PRESETS[0]
  return `aevalsrc='${def.expr}|${def.expr}':s=48000:d=${def.seconds}${def.chain ?? ""}`
}

export const sfxLabel = (preset: SfxPreset): string =>
  SFX_PRESETS.find((p) => p.value === preset)?.label ?? preset

export const sfxSeconds = (preset: SfxPreset): number =>
  SFX_PRESETS.find((p) => p.value === preset)?.seconds ?? 1
