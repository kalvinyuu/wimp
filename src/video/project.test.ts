import { describe, expect, it } from "bun:test"
import { AUDIO_PRESETS } from "./audio-chain"
import { parseProject } from "./project"

const base = { version: 1, cuts: [], stills: [] }

describe("project audio migration", () => {
  it("maps the old denoise + voice boolean to the clean preset", () => {
    const project = parseProject(JSON.stringify({ ...base, denoise: 2, voice: true }))
    expect(project.audio.preset).toBe("clean")
    expect(project.audio.denoise).toBe(2)
    expect(project.audio.gate).toBe(false)
    expect(project.audio.aiDenoise).toBe(false)
  })

  it("keeps a new audio object intact", () => {
    const audio = { ...AUDIO_PRESETS.podcast }
    const project = parseProject(JSON.stringify({ ...base, audio }))
    expect(project.audio).toEqual(audio)
  })

  it("splits the old eq and compression fields into per-stage flags", () => {
    const project = parseProject(
      JSON.stringify({
        ...base,
        audio: { preset: "podcast", eq: false, compression: "serial", presence: true },
      }),
    )
    expect(project.audio.highpass).toBe(false)
    expect(project.audio.mudCut).toBe(false)
    expect(project.audio.compressor).toBe(true)
    expect(project.audio.serial).toBe(true)
    expect(project.audio.air).toBe(true)
  })
})
