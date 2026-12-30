import type { Range, Word } from "./types"
import { parseDuration } from "./transcript"
import { run, withFF, writeInput } from "./ffmpeg"

const INPUT = "input.mp4"

/** Model is ~80 MB quantized and fetched once per page load. */
const MODEL = "onnx-community/whisper-base_timestamped"

type AsrResult = {
  chunks?: { text?: string; timestamp?: [number | null, number | null] }[]
  text?: string
}

type Transcriber = (audio: Float32Array, options: Record<string, unknown>) => Promise<AsrResult>

let transcriber: Promise<Transcriber> | null = null
let loadProgress: ((p: number) => void) | null = null

async function load(onProgress?: (p: number) => void): Promise<Transcriber> {
  if (onProgress) loadProgress = onProgress
  transcriber ??= (async () => {
    const { pipeline, env } = await import("@huggingface/transformers")
    env.allowLocalModels = false
    return (await pipeline("automatic-speech-recognition", MODEL, {
      dtype: "q8",
      progress_callback: (p: { status: string; progress?: number }) => {
        if (p.status === "progress" && typeof p.progress === "number") {
          loadProgress?.(p.progress / 100)
        }
      },
    })) as unknown as Transcriber
  })()
  return transcriber
}

/** Mono 16 kHz floats from the video, which is what Whisper wants. */
async function extractAudio(file: File): Promise<Float32Array> {
  return withFF(async (ff) => {
    await writeInput(ff, INPUT, file)
    try {
      const { code } = await run(ff, [
        "-i",
        INPUT,
        "-vn",
        "-ac",
        "1",
        "-ar",
        "16000",
        "-f",
        "f32le",
        "audio.f32",
      ])
      if (code !== 0) throw new Error("This video has no audio track to transcribe")
      const data = await ff.readFile("audio.f32")
      const copy = new Uint8Array(data as Uint8Array)
      return new Float32Array(copy.buffer, copy.byteOffset, copy.byteLength / 4)
    } finally {
      await ff.deleteFile("audio.f32").catch(() => undefined)
      await ff.deleteFile(INPUT).catch(() => undefined)
    }
  })
}

/** Word-level transcript. `onProgress` covers model download and extraction. */
export async function transcribe(file: File, onProgress?: (p: number) => void): Promise<Word[]> {
  onProgress?.(0)
  const audio = await extractAudio(file)
  onProgress?.(0.15)

  const asr = await load((p) => onProgress?.(0.15 + p * 0.45))
  onProgress?.(0.6)

  const result = await asr(audio, {
    return_timestamps: "word",
    chunk_length_s: 30,
    stride_length_s: 5,
  })

  const words: Word[] = []
  for (const chunk of result.chunks ?? []) {
    const start = chunk.timestamp?.[0]
    const end = chunk.timestamp?.[1]
    const text = chunk.text?.trim()
    if (typeof start !== "number" || typeof end !== "number" || !text) continue
    words.push({ text, start, end })
  }
  onProgress?.(1)
  return words
}

/** Silent spans from ffmpeg's own detector, so pauses work without a transcript. */
export async function findPauses(file: File, minSeconds = 0.7): Promise<Range[]> {
  return withFF(async (ff) => {
    await writeInput(ff, INPUT, file)
    try {
      const { log } = await run(ff, [
        "-hide_banner",
        "-i",
        INPUT,
        "-vn",
        "-af",
        `silencedetect=noise=-30dB:d=${minSeconds}`,
        "-f",
        "null",
        "-",
      ])

      const total = parseDuration(log)
      const ranges: Range[] = []
      let start: number | null = null
      for (const match of log.matchAll(/silence_(start|end):\s*([\d.]+)/g)) {
        const at = Number(match[2])
        if (match[1] === "start") start = at
        else if (start !== null) {
          ranges.push({ start, end: at })
          start = null
        }
      }
      if (start !== null) ranges.push({ start, end: total || start + minSeconds })
      return ranges
    } finally {
      await ff.deleteFile(INPUT).catch(() => undefined)
    }
  })
}
