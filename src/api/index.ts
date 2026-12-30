import { DEFAULT_QUALITY, encodeCanvas, supportsEncode } from "../utils/encode"

export type ImageInput = string | File | Blob | URL | HTMLImageElement | HTMLCanvasElement

export { DEFAULT_QUALITY, sniffFormat, supportsEncode } from "../utils/encode"

export interface ImageMetadata {
  width: number
  height: number
  format: string
  size: number
  hasAlpha: boolean
}

export interface CompressOptions {
  targetSize: number | string
  format?: "png" | "jpeg" | "webp" | "avif"
  quality?: number
  maxWidth?: number
  maxHeight?: number
}

export interface CompressResult {
  blob: Blob
  size: number
  format: string
  width: number
  height: number
}

export interface ResizeOptions {
  width?: number
  height?: number
  fit?: "contain" | "cover" | "fill"
}

export interface ConvertOptions {
  format: "png" | "jpeg" | "webp" | "avif"
  quality?: number
}

const parseSize = (size: number | string): number => {
  if (typeof size === "number") return size
  const match = size.match(/^(\d+(?:\.\d+)?)\s*(kb|mb|gb|b)?$/i)
  if (!match) throw new Error(`Invalid size: ${size}`)
  const value = parseFloat(match[1])
  const unit = (match[2] || "b").toLowerCase()
  const multipliers: Record<string, number> = {
    b: 1,
    kb: 1024,
    mb: 1024 * 1024,
    gb: 1024 * 1024 * 1024,
  }
  return Math.floor(value * multipliers[unit])
}

const getFormat = (input: ImageInput): string => {
  if (typeof input === "string") {
    const ext = input.split(".").pop()?.toLowerCase()
    if (ext === "jpg") return "jpeg"
    return ext || "png"
  }
  if (input instanceof File || input instanceof Blob) {
    return input.type.split("/")[1] || "png"
  }
  return "png"
}

const loadImage = async (input: ImageInput): Promise<{ img: HTMLImageElement; format: string }> => {
  if (input instanceof HTMLImageElement) {
    return { img: input, format: getFormat(input.src) }
  }
  if (input instanceof HTMLCanvasElement) {
    const dataUrl = input.toDataURL()
    const img = await loadImage(dataUrl)
    return img
  }
  if (input instanceof Blob) {
    return loadImage(URL.createObjectURL(input))
  }
  if (input instanceof URL) {
    return loadImage(input.href)
  }
  if (typeof input === "string") {
    return new Promise((resolve, reject) => {
      const img = new Image()
      img.crossOrigin = "anonymous"
      img.onload = () => resolve({ img, format: getFormat(input) })
      img.onerror = () => reject(new Error(`Failed to load image: ${input}`))
      img.src = input
    })
  }
  throw new Error("Unsupported input type")
}

const getBlobSize = async (blob: Blob): Promise<number> => {
  return blob.size
}

export const getMetadata = async (input: ImageInput): Promise<ImageMetadata> => {
  let blob: Blob
  if (input instanceof Blob) {
    blob = input
  } else if (input instanceof File) {
    blob = input
  } else {
    const { img, format } = await loadImage(input)
    const canvas = document.createElement("canvas")
    canvas.width = img.width
    canvas.height = img.height
    const ctx = canvas.getContext("2d")!
    ctx.drawImage(img, 0, 0)
    blob = await new Promise<Blob>((resolve) =>
      canvas.toBlob((b) => resolve(b!), format === "jpeg" ? "image/jpeg" : `image/${format}`),
    )
  }
  const size = await getBlobSize(blob)
  const { img, format } = await loadImage(input)
  return {
    width: img.width,
    height: img.height,
    format,
    size,
    hasAlpha: format !== "jpeg",
  }
}

export const compress = async (
  input: ImageInput,
  options: CompressOptions,
): Promise<CompressResult> => {
  const targetBytes = parseSize(options.targetSize)
  const format = options.format || "png"
  const quality = options.quality ?? DEFAULT_QUALITY[format]

  // AVIF has no browser encoder today: `toBlob("image/avif")` hands back PNG.
  // Fail loudly here instead of returning the wrong format from a function whose
  // whole job is choosing a format.
  if (!(await supportsEncode(format))) {
    throw new Error(`This browser cannot encode ${format}`)
  }

  const { img } = await loadImage(input)

  let width = img.width
  let height = img.height

  if (options.maxWidth && width > options.maxWidth) {
    const ratio = options.maxWidth / width
    width = options.maxWidth
    height = Math.round(height * ratio)
  }
  if (options.maxHeight && height > options.maxHeight) {
    const ratio = options.maxHeight / height
    height = options.maxHeight
    width = Math.round(width * ratio)
  }

  const canvas = document.createElement("canvas")
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext("2d")!
  ctx.drawImage(img, 0, 0, width, height)

  const mimeType = format === "jpeg" ? "image/jpeg" : `image/${format}`

  let blob = await new Promise<Blob>((resolve) =>
    canvas.toBlob((b) => resolve(b!), mimeType, quality),
  )

  let currentQuality = quality

  if (blob.size > targetBytes && format !== "png") {
    while (blob.size > targetBytes && currentQuality > 0.1) {
      currentQuality -= 0.1
      blob = await new Promise<Blob>((resolve) =>
        canvas.toBlob((b) => resolve(b!), mimeType, currentQuality),
      )
    }
  }

  if (blob.size > targetBytes && (format === "webp" || format === "avif")) {
    if (width > 800 || height > 800) {
      const scale = Math.min(800 / width, 800 / height)
      width = Math.round(width * scale)
      height = Math.round(height * scale)
      canvas.width = width
      canvas.height = height
      ctx.drawImage(img, 0, 0, width, height)
      blob = await new Promise<Blob>((resolve) =>
        canvas.toBlob((b) => resolve(b!), mimeType, currentQuality),
      )
    }
  }

  return {
    blob,
    size: blob.size,
    format,
    width,
    height,
  }
}

export const resize = async (input: ImageInput, options: ResizeOptions): Promise<Blob> => {
  const { img } = await loadImage(input)

  let width = options.width || img.width
  let height = options.height || img.height

  if (options.fit === "contain" || options.fit === "cover") {
    const imgRatio = img.width / img.height
    const targetRatio = width / height

    if (options.fit === "contain") {
      if (targetRatio > imgRatio) {
        width = Math.round(height * imgRatio)
      } else {
        height = Math.round(width / imgRatio)
      }
    } else {
      if (targetRatio > imgRatio) {
        height = Math.round(width / imgRatio)
      } else {
        width = Math.round(height * imgRatio)
      }
    }
  }

  const canvas = document.createElement("canvas")
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext("2d")!
  ctx.drawImage(img, 0, 0, width, height)

  const format = getFormat(input)
  const mimeType = format === "jpeg" ? "image/jpeg" : `image/${format}`

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob)
      else reject(new Error("Failed to create blob"))
    }, mimeType)
  })
}

export const convert = async (input: ImageInput, options: ConvertOptions): Promise<Blob> => {
  const { img } = await loadImage(input)

  const canvas = document.createElement("canvas")
  canvas.width = img.width
  canvas.height = img.height
  const ctx = canvas.getContext("2d")!
  ctx.drawImage(img, 0, 0)

  // Throws instead of returning a PNG pretending to be AVIF/WebP. Engines with no
  // encoder for the requested type fall back silently, which used to ship the
  // wrong bytes with the requested extension.
  return encodeCanvas(canvas, options.format, options.quality)
}

export const toDataURL = async (input: ImageInput, options?: ConvertOptions): Promise<string> => {
  const { img } = await loadImage(input)

  const canvas = document.createElement("canvas")
  canvas.width = img.width
  canvas.height = img.height
  const ctx = canvas.getContext("2d")!
  ctx.drawImage(img, 0, 0)

  const format = options?.format || getFormat(input)
  const mimeType = format === "jpeg" ? "image/jpeg" : `image/${format}`
  const quality = options?.quality ?? 0.9

  return canvas.toDataURL(mimeType, quality)
}

export const toBlob = async (input: ImageInput, options?: ConvertOptions): Promise<Blob> => {
  if (input instanceof Blob) return input
  if (input instanceof File) return input
  return convert(input, options || { format: "png" })
}
