import { parseLoudnorm, parseNoiseFloor } from "./audio-chain"
import { run, withFF, writeInput } from "./ffmpeg"
import type { AudioCalibration } from "./types"

const INPUT = "input.mp4"

interface Silence {
  start: number
  end: number
}

function longestSilence(log: string): Silence | null {
  const ranges: Silence[] = []
  let start: number | null = null
  for (const match of log.matchAll(/silence_(start|end):\s*([\d.]+)/g)) {
    const at = Number(match[2])
    if (match[1] === "start") start = at
    else if (start !== null) {
      ranges.push({ start, end: at })
      start = null
    }
  }
  return ranges.sort((a, b) => b.end - b.start - (a.end - a.start))[0] ?? null
}

/**
 * One analysis pass over the source audio: loudness/true peak for two-pass
 * loudnorm, plus the room tone from the longest silent span. Cached by the
 * editor and reused for preview, sections and the full export.
 */
export async function analyzeAudio(file: File): Promise<AudioCalibration> {
  return withFF(async (ff) => {
    await writeInput(ff, INPUT, file)
    try {
      const analysis = await run(ff, [
        "-hide_banner",
        "-i",
        INPUT,
        "-vn",
        "-af",
        "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json",
        "-f",
        "null",
        "-",
      ])
      const loudness = parseLoudnorm(analysis.log)
      if (!loudness) throw new Error("Could not measure this video's audio")

      const silence = await run(ff, [
        "-hide_banner",
        "-i",
        INPUT,
        "-vn",
        "-af",
        "silencedetect=noise=-35dB:d=0.3",
        "-f",
        "null",
        "-",
      ])

      let noiseFloorDb: number | null = null
      const quiet = longestSilence(silence.log)
      if (quiet) {
        const seconds = Math.min(2, quiet.end - quiet.start)
        const room = await run(ff, [
          "-hide_banner",
          "-ss",
          String(quiet.start),
          "-t",
          String(seconds),
          "-i",
          INPUT,
          "-vn",
          "-af",
          "volumedetect",
          "-f",
          "null",
          "-",
        ])
        noiseFloorDb = parseNoiseFloor(room.log)
      }

      return { ...loudness, noiseFloorDb }
    } finally {
      await ff.deleteFile(INPUT).catch(() => undefined)
    }
  })
}
