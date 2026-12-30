import { FFmpeg } from "@ffmpeg/ffmpeg"
import coreURL from "@ffmpeg/core?url"
import wasmURL from "@ffmpeg/core/wasm?url"
// The class worker imports const.js/errors.js; `?url` copies it raw and those
// imports 404 in a production build, so bundle it as an ES module worker.
import classWorkerURL from "@ffmpeg/ffmpeg/worker?worker&url"

/**
 * One ffmpeg instance, loaded once, and every job queued behind the last.
 *
 * The instance owns a single MEMFS and a single wasm heap, so two concurrent
 * `exec()` calls would trample each other's temp files. The queue is the whole
 * concurrency policy.
 */
let ffmpeg: FFmpeg | null = null
let loaded: Promise<FFmpeg> | null = null
let tail: Promise<unknown> = Promise.resolve()

export function getFFmpeg(): Promise<FFmpeg> {
  loaded ??= (async () => {
    const ff = new FFmpeg()
    await ff.load({ coreURL, wasmURL, classWorkerURL })
    ffmpeg = ff
    return ff
  })()
  return loaded
}

/** True once the wasm core is in memory (the page can skip the download). */
export const isLoaded = (): boolean => ffmpeg !== null

/** Run `job` with exclusive access to the ffmpeg instance. */
export function withFF<T>(job: (ff: FFmpeg) => Promise<T>): Promise<T> {
  const next = tail.then(async () => job(await getFFmpeg()))
  // A failed job must not poison the queue.
  tail = next.catch(() => undefined)
  return next
}

export async function writeInput(ff: FFmpeg, path: string, file: File | Blob): Promise<void> {
  await ff.writeFile(path, new Uint8Array(await file.arrayBuffer()))
}

interface ExecHooks {
  progress?: (p: number) => void
  log?: (line: string) => void
}

/** Run one ffmpeg command, returning its exit code and stderr text. */
export async function run(
  ff: FFmpeg,
  args: string[],
  hooks: ExecHooks = {},
): Promise<{ code: number; log: string }> {
  let log = ""
  const onLog = (e: { message: string }) => {
    log += `${e.message}\n`
    hooks.log?.(e.message)
  }
  const onProgress = (e: { progress: number }) => hooks.progress?.(e.progress)
  ff.on("log", onLog)
  ff.on("progress", onProgress)
  try {
    return { code: await ff.exec(args), log }
  } finally {
    ff.off("log", onLog)
    ff.off("progress", onProgress)
  }
}

export function toBlob(data: Uint8Array | string, type = "video/mp4"): Blob {
  return new Blob([data as BlobPart], { type })
}
