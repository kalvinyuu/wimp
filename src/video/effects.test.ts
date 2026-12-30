import { describe, expect, it } from "bun:test"
import {
  DEFAULT_EFFECTS,
  hasEffects,
  moodFilter,
  motionFilter,
  SFX_PRESETS,
  sfxFilter,
  soundFilter,
} from "./effects"

describe("motionFilter", () => {
  it("is empty for none", () => {
    expect(motionFilter("none", 2, 30, 320, 240)).toBe("")
  })

  it("builds a bounded zoompan for zoom-in", () => {
    const filter = motionFilter("zoom-in", 2, 30, 320, 240)
    expect(filter).toContain("zoompan")
    expect(filter).toContain("1.12")
    expect(filter).toContain("s=320x240")
  })

  it("pans over the segment duration", () => {
    const filter = motionFilter("pan-left", 2, 30, 320, 240)
    expect(filter).toContain("crop=")
    expect(filter).toContain("t/2")
  })

  it("shakes on two axes", () => {
    const filter = motionFilter("shake", 2, 30, 320, 240)
    expect(filter).toContain("sin(t*40)")
    expect(filter).toContain("cos(t*37)")
  })
})

describe("moodFilter", () => {
  it("is empty for none", () => {
    expect(moodFilter("none")).toBe("")
  })

  it("desaturates noir", () => {
    expect(moodFilter("noir")).toContain("hue=s=0")
  })

  it("vignettes suspense", () => {
    expect(moodFilter("suspense")).toContain("vignette")
  })
})

describe("soundFilter", () => {
  it("is empty for none", () => {
    expect(soundFilter("none", 5)).toBe("")
  })

  it("synthesises the bed for the whole timeline", () => {
    const filter = soundFilter("drone", 5)
    expect(filter).toContain("aevalsrc=")
    expect(filter).toContain("d=5.000")
  })

  it("keeps expressions comma-free so filter_complex does not split them", () => {
    for (const sound of ["drone", "heartbeat", "riser"] as const) {
      expect(soundFilter(sound, 5)).not.toContain(",")
    }
  })
})

describe("sfxFilter", () => {
  it("builds a 1-2 second snippet for every preset", () => {
    for (const preset of SFX_PRESETS) {
      const filter = sfxFilter(preset.value)
      expect(filter).toContain("aevalsrc=")
      expect(filter).toContain(`d=${preset.seconds}`)
      expect(preset.seconds).toBeLessThanOrEqual(2)
    }
  })

  it("quotes random() so its comma cannot split the graph", () => {
    expect(sfxFilter("whoosh")).toContain("aevalsrc='")
  })
})

describe("hasEffects", () => {
  it("is false for the default settings", () => {
    expect(hasEffects(DEFAULT_EFFECTS)).toBe(false)
  })

  it("is true when any effect is on", () => {
    expect(hasEffects({ ...DEFAULT_EFFECTS, mood: "noir" })).toBe(true)
    expect(
      hasEffects({
        ...DEFAULT_EFFECTS,
        sfx: [{ id: "a", at: 1, preset: "pop" }],
      }),
    ).toBe(true)
  })
})
