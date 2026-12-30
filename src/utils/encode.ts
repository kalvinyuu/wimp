export type EncodeFormat = "png" | "jpeg" | "webp" | "avif"

/**
 * Per-format defaults. These are NOT interchangeable: AVIF 0.5 ≈ WebP 0.8 ≈
 * JPEG 0.75 in perceived quality. One shared number across formats is how you
 * end up with bloated AVIF and mushy WebP.
 */
export const DEFAULT_QUALITY: Record<EncodeFormat, number> = {
  png: 1,
  jpeg: 0.85,
  webp: 0.8,
  avif: 0.5,
}

/** Lossless formats ignore the quality argument entirely. */
export const isLosslessAt = (format: EncodeFormat, quality: number): boolean =>
  format === "png" || (format === "webp" && quality >= 1)

export const mimeFor = (format: EncodeFormat): string =>
  format === "jpeg" ? "image/jpeg" : `image/${format}`

const support = new Map<EncodeFormat, Promise<boolean>>()

/**
 * Does this engine *actually* encode `format`?
 *
 * Canvas `toBlob` silently substitutes PNG when the requested type has no
 * encoder — no throw, no error event. `blob.type` is the only honest signal, so
 * probe once and cache it.
 */
export function supportsEncode(format: EncodeFormat): Promise<boolean> {
  const cached = support.get(format)
  if (cached) return cached

  const mime = mimeFor(format)
  const probe = new Promise<boolean>((resolve) => {
    if (typeof document === "undefined") {
      resolve(false)
      return
    }
    const canvas = document.createElement("canvas")
    canvas.width = 1
    canvas.height = 1
    canvas.toBlob((blob) => resolve(blob?.type === mime), mime, 0.8)
  })

  support.set(format, probe)
  return probe
}

/**
 * Encode a canvas, refusing to lie.
 *
 * Throws when the engine cannot encode the format or fell back to another one,
 * instead of returning a PNG with a `.webp` filename. Callers that want a
 * graceful fallback should check `supportsEncode` first and pick a format they
 * can actually produce (client: PNG/WebP; AVIF is a server job).
 */
export async function encodeCanvas(
  canvas: HTMLCanvasElement | OffscreenCanvas,
  format: EncodeFormat,
  quality: number = DEFAULT_QUALITY[format],
): Promise<Blob> {
  const mime = mimeFor(format)

  if (!(await supportsEncode(format))) {
    throw new Error(`This browser cannot encode ${format}`)
  }

  const blob =
    canvas instanceof OffscreenCanvas
      ? await canvas.convertToBlob({ type: mime, quality })
      : await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, mime, quality))

  if (!blob) throw new Error(`Failed to encode ${format}`)
  if (blob.type !== mime) throw new Error(`Encoder fell back to ${blob.type}`)
  return blob
}

/** Read the real format of a blob, independent of its filename or mime guess. */
export async function sniffFormat(blob: Blob): Promise<EncodeFormat | null> {
  const head = new Uint8Array(await blob.slice(0, 32).arrayBuffer())
  const ascii = (start: number, end: number) => String.fromCharCode(...head.slice(start, end))

  if (head[0] === 0x89 && ascii(1, 4) === "PNG") return "png"
  if (head[0] === 0xff && head[1] === 0xd8) return "jpeg"
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return "webp"
  if (ascii(4, 8) === "ftyp" && ascii(8, 12).includes("avif")) return "avif"
  return null
}
