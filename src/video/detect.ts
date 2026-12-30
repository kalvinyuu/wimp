import { withFF, writeInput } from "./ffmpeg"

const INPUT = "input.mp4"

/**
 * Scene-change timestamps, in seconds.
 *
 * ffmpeg decodes the whole file for this, so it is a button, not something that
 * runs on load. Progress comes from the decoder's frame counter.
 */
export async function detectScenes(
  file: File,
  opts: { threshold?: number; onProgress?: (p: number) => void } = {},
): Promise<number[]> {
  const threshold = opts.threshold ?? 0.4

  return withFF(async (ff) => {
    await writeInput(ff, INPUT, file)

    let log = ""
    const onLog = (e: { message: string }) => {
      log += `${e.message}\n`
    }
    const onProgress = (e: { progress: number }) => opts.onProgress?.(e.progress)
    ff.on("log", onLog)
    ff.on("progress", onProgress)

    try {
      // The comma is part of gt()'s argument, so it must survive the filter parser.
      await ff.exec([
        "-i",
        INPUT,
        "-an",
        "-vf",
        `select=gt(scene\\,${threshold}),showinfo`,
        "-f",
        "null",
        "-",
      ])
    } finally {
      ff.off("log", onLog)
      ff.off("progress", onProgress)
      await ff.deleteFile(INPUT).catch(() => undefined)
    }

    const times = [...log.matchAll(/pts_time:([\d.]+)/g)]
      .map((m) => Number(m[1]))
      .sort((a, b) => a - b)

    // The first frame of the file always "changes"; drop it, and collapse hits
    // that are within half a second so one cut doesn't arrive three times.
    const cuts: number[] = []
    for (const t of times) {
      if (t < 0.2) continue
      if (cuts.length > 0 && t - cuts[cuts.length - 1] < 0.5) continue
      cuts.push(Number(t.toFixed(3)))
    }
    return cuts
  })
}
