import { describe, expect, it } from "bun:test"
import {
  applyPreset,
  buildAudioChain,
  DEFAULT_AUDIO,
  gateThreshold,
  hasAudioProcessing,
  needsCalibration,
  parseLoudnorm,
  parseNoiseFloor,
} from "./audio-chain"
import type { AudioCalibration } from "./types"

const calibration: AudioCalibration = {
  noiseFloorDb: -45,
  inputI: -22.4,
  inputTp: -3.1,
  inputLra: 6,
  inputThresh: -32,
  offset: 0.3,
}

describe("audio presets", () => {
  it("off has no chain", () => {
    expect(buildAudioChain(DEFAULT_AUDIO)).toBe("")
    expect(hasAudioProcessing(DEFAULT_AUDIO)).toBe(false)
  })

  it("studio uses DeepFilterNet instead of the ffmpeg denoiser", () => {
    const settings = applyPreset("studio")
    expect(settings.aiDenoise).toBe(true)
    expect(settings.denoise).toBe(0)
    expect(hasAudioProcessing(settings)).toBe(true)
    const chain = buildAudioChain({ ...settings, denoise: 2 })
    expect(chain).not.toContain("afftdn")
    expect(chain).toContain("highpass")
    expect(chain).toContain("loudnorm=I=-14")
  })

  it("an AI-only chain has no ffmpeg audio filters", () => {
    expect(buildAudioChain({ ...DEFAULT_AUDIO, aiDenoise: true })).toBe("")
  })

  it("podcast enables the restoration, dynamics and polish stages", () => {
    const settings = applyPreset("podcast")
    expect(hasAudioProcessing(settings)).toBe(true)
    expect(needsCalibration(settings)).toBe(true)
    expect(settings.gate).toBe(true)
    expect(settings.highpass).toBe(true)
    expect(settings.mudCut).toBe(true)
    expect(settings.deEsser).toBe(true)
    expect(settings.compressor).toBe(true)
    expect(settings.serial).toBe(true)
    expect(settings.air).toBe(true)
  })
})

describe("chain order", () => {
  const chain = buildAudioChain(applyPreset("podcast"), calibration)
  const stages = [
    "afftdn",
    "dialoguenhance",
    "agate",
    "highpass",
    "acompressor",
    "deesser",
    "treble",
    "aexciter",
    "asoftclip",
    "loudnorm",
  ]

  it("includes every stage", () => {
    for (const stage of stages) expect(chain).toContain(stage)
  })

  it("runs them in the documented order", () => {
    const positions = stages.map((stage) => chain.indexOf(stage))
    for (let i = 1; i < positions.length; i++) {
      expect(positions[i]).toBeGreaterThan(positions[i - 1])
    }
  })

  it("uses the measured noise floor and gate", () => {
    expect(chain).toContain("afftdn=nf=-45")
    expect(chain).toContain("agate=threshold=0.0141")
    expect(chain).toContain("loudnorm=I=-14")
  })

  it("serial compression is two compressors", () => {
    expect(chain.match(/acompressor=/g)?.length).toBe(2)
  })
})

describe("loudness modes", () => {
  it("limit only uses alimiter", () => {
    expect(buildAudioChain({ ...DEFAULT_AUDIO, loudness: "limit" })).toBe(
      "alimiter=limit=0.841:level=false",
    )
  })

  it("uses single-pass loudnorm without calibration", () => {
    expect(buildAudioChain({ ...DEFAULT_AUDIO, loudness: "-14" })).toContain("loudnorm=I=-14")
  })
})

describe("gateThreshold", () => {
  it("sits above the measured noise floor", () => {
    expect(gateThreshold(DEFAULT_AUDIO, calibration)).toBeCloseTo(0.0141, 4)
  })

  it("falls back without calibration", () => {
    expect(gateThreshold(DEFAULT_AUDIO)).toBe(0.02)
  })
})

describe("calibration parsing", () => {
  it("reads loudnorm's JSON block", () => {
    const log = `[Parsed_loudnorm_0] Summary:\n{\n "input_i" : "-22.40",\n "input_tp" : "-3.10",\n "input_lra" : "6.00",\n "input_thresh" : "-32.00",\n "target_offset" : "0.30"\n}`
    expect(parseLoudnorm(log)).toEqual({
      inputI: -22.4,
      inputTp: -3.1,
      inputLra: 6,
      inputThresh: -32,
      offset: 0.3,
    })
  })

  it("returns null for a missing block", () => {
    expect(parseLoudnorm("no json here")).toBeNull()
  })

  it("reads volumedetect's mean level", () => {
    expect(parseNoiseFloor("mean_volume: -45.2 dB")).toBe(-45.2)
  })
})
