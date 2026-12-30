import type { FFmpeg } from "@ffmpeg/ffmpeg"
import wasmUrl from "@lofcz/deepfilternet-web/df_bg.wasm?url"
import { run } from "./ffmpeg"
import type { AudioStrength } from "./types"

const INPUT = "input.mp4"

/** DeepFilterNet's attenuation limit in dB; 100 is full suppression. */
const ATTENUATION: Record<AudioStrength, number> = { light: 12, medium: 24, strong: 100 }

/**
 * STFT + model delay of the baked DeepFilterNet3 model:
 * (fft_size 960 - hop_size 480) + lookahead 2 * hop_size 480 = 1440 samples.
 */
const DELAY = 960 - 480 + 2 * 480

type Module = typeof import("@lofcz/deepfilternet-web")
let loaded: Promise<Module> | null = null
const load = (): Promise<Module> => (loaded ??= import("@lofcz/deepfilternet-web"))

/**
 * DeepFilterNet3 on a mono 48 kHz buffer. It streams frame by frame, so the
 * first `DELAY` samples are silence; they are dropped and the tail is padded so
 * the result lines up with the video.
 */
export async function denoisePcm(
  pcm: Float32Array,
  strength: AudioStrength,
  onProgress?: (p: number) => void,
): Promise<Float32Array> {
  if (pcm.length === 0) return pcm

  const { DeepFilter } = await load()
  const filter = await DeepFilter.create({
    wasmUrl,
    attenuationLimit: ATTENUATION[strength],
  })

  try {
    const frame = filter.frameLength
    const padded = Math.ceil(pcm.length / frame) * frame
    const out = new Float32Array(padded)

    for (let offset = 0; offset < padded; offset += frame) {
      const input = new Float32Array(frame)
      input.set(pcm.subarray(offset, Math.min(offset + frame, pcm.length)))
      out.set(filter.process(input), offset)
      onProgress?.(Math.min(1, (offset + frame) / padded))
      // Yield so a long file does not freeze the editor.
      if ((offset / frame) % 16 === 0) await new Promise((resolve) => setTimeout(resolve, 0))
    }

    if (out.length > DELAY) {
      out.copyWithin(0, DELAY)
      out.fill(0, out.length - DELAY)
    }
    return out.subarray(0, pcm.length)
  } finally {
    filter.destroy()
  }
}

/**
 * Replace the working input's audio with the DeepFilterNet3 track. The video is
 * stream-copied into a temp MP4, so the rest of the render is unchanged.
 */
export async function denoiseInput(
  ff: FFmpeg,
  strength: AudioStrength,
  onProgress?: (p: number) => void,
): Promise<void> {
  const extract = await run(ff, [
    "-i",
    INPUT,
    "-vn",
    "-ac",
    "1",
    "-ar",
    "48000",
    "-f",
    "f32le",
    "dfn-in.f32",
  ])
  if (extract.code !== 0) throw new Error("This video has no audio track to enhance")

  try {
    const data = await ff.readFile("dfn-in.f32")
    const copy = new Uint8Array(data as Uint8Array)
    const pcm = new Float32Array(copy.buffer, copy.byteOffset, copy.byteLength / 4)
    const clean = await denoisePcm(pcm, strength, onProgress)
    await ff.writeFile(
      "dfn-out.f32",
      new Uint8Array(clean.buffer, clean.byteOffset, clean.byteLength),
    )

    const mux = await run(ff, [
      "-i",
      INPUT,
      "-f",
      "f32le",
      "-ar",
      "48000",
      "-ac",
      "1",
      "-i",
      "dfn-out.f32",
      "-map",
      "0:v",
      "-map",
      "1:a",
      "-c:v",
      "copy",
      "-c:a",
      "aac",
      "-b:a",
      "256k",
      "-shortest",
      "dfn.mp4",
    ])
    if (mux.code !== 0) throw new Error(`DeepFilterNet mux failed (ffmpeg exit ${mux.code})`)

    await ff.deleteFile(INPUT)
    await ff.rename("dfn.mp4", INPUT)
  } finally {
    await ff.deleteFile("dfn-in.f32").catch(() => undefined)
    await ff.deleteFile("dfn-out.f32").catch(() => undefined)
    await ff.deleteFile("dfn.mp4").catch(() => undefined)
  }
}
