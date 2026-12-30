import { Point, CropRect, ResizeHandle, BlurMode } from "../types/wimp"
import type { JSX } from "preact"

export const boundCoordinates = (x: number, y: number, canvas: HTMLCanvasElement): Point => {
  return {
    x: Math.max(0, Math.min(x, canvas.width)),
    y: Math.max(0, Math.min(y, canvas.height)),
  }
}

export const flipAspectRatio = (ratio: string): string => {
  if (ratio === "1:1") return "1:1"
  const [w, h] = ratio.split(":").map(Number)
  return `${h}:${w}`
}

export const getCropRect = (cropStart: Point | null, cropEnd: Point | null): CropRect | null => {
  if (!cropStart || !cropEnd) return null

  const x = Math.min(cropStart.x, cropEnd.x)
  const y = Math.min(cropStart.y, cropEnd.y)
  const width = Math.abs(cropEnd.x - cropStart.x)
  const height = Math.abs(cropEnd.y - cropStart.y)

  return { x, y, width, height }
}

export const getResizeHandle = (
  mouseX: number,
  mouseY: number,
  rect: CropRect | null,
): ResizeHandle => {
  if (!rect) return null

  const tolerance = 6

  if (Math.abs(mouseX - rect.x) <= tolerance && Math.abs(mouseY - rect.y) <= tolerance) return "nw"
  if (
    Math.abs(mouseX - (rect.x + rect.width)) <= tolerance &&
    Math.abs(mouseY - rect.y) <= tolerance
  )
    return "ne"
  if (
    Math.abs(mouseX - rect.x) <= tolerance &&
    Math.abs(mouseY - (rect.y + rect.height)) <= tolerance
  )
    return "sw"
  if (
    Math.abs(mouseX - (rect.x + rect.width)) <= tolerance &&
    Math.abs(mouseY - (rect.y + rect.height)) <= tolerance
  )
    return "se"

  return null
}

export const isInsideCropArea = (
  mouseX: number,
  mouseY: number,
  rect: CropRect | null,
): boolean => {
  if (!rect) return false

  return (
    mouseX >= rect.x &&
    mouseX <= rect.x + rect.width &&
    mouseY >= rect.y &&
    mouseY <= rect.y + rect.height
  )
}

export const getCanvasCoordinates = (
  e: JSX.TargetedMouseEvent<HTMLCanvasElement> | JSX.TargetedTouchEvent<HTMLCanvasElement>,
  canvas: HTMLCanvasElement | null,
): Point => {
  if (!canvas) return { x: 0, y: 0 }

  const rect = canvas.getBoundingClientRect()

  let clientX: number, clientY: number

  if ("touches" in e && e.touches.length > 0) {
    clientX = e.touches[0].clientX
    clientY = e.touches[0].clientY
  } else if ("clientX" in e) {
    clientX = e.clientX
    clientY = e.clientY
  } else {
    return { x: 0, y: 0 }
  }

  const x = (clientX - rect.left) * (canvas.width / rect.width)
  const y = (clientY - rect.top) * (canvas.height / rect.height)

  return boundCoordinates(x, y, canvas)
}

// Stack Blur Algorithm - O(n*r) instead of O(n*r²)
// Based on: https://github.com/quasimondo/StackBlur
const const1 = 0.004 * 255
const const2 = 0.008 * 255
const const3 = 0.016 * 255

function fastBlur(pixels: Uint8ClampedArray, width: number, height: number, radius: number): void {
  if (radius < 1) return

  const div = radius + radius + 1
  const wm = width - 1
  const hm = height - 1
  const mulSum = Math.floor(65536 / div)
  const shDiv = (Math.floor((div + 1) / 2) * (div + 1)) / 2
  const pad = Math.floor(div / 2) + 1

  const r = new Int32Array(width * height)
  const g = new Int32Array(width * height)
  const b = new Int32Array(width * height)
  const a = new Int32Array(width * height)

  let rP, gP, bP, aP
  let x, y, i, p, yp, yi, yw
  let v

  yw = yi = 0

  for (y = 0; y < height; y++) {
    aP = y * width
    for (x = 0; x < width; x++) {
      r[aP] = 0
      g[aP] = 0
      b[aP] = 0
      a[aP] = 0
      aP++
    }
  }

  for (i = 0; i < width; i++) {
    rP = i
    gP = i
    bP = i
    aP = i

    let rSum = 0
    let gSum = 0
    let bSum = 0
    let aSum = 0

    let yp = -radius * width

    for (let vRadius = -radius; vRadius <= radius; vRadius++) {
      y = Math.max(0, yp) + i

      rSum += r[y]
      gSum += g[y]
      bSum += b[y]
      aSum += a[y]

      yp += width
    }

    yp = i
    for (y = 0; y < height; y++) {
      r[yp] = Math.floor((rSum * mulSum) / shDiv)
      g[yp] = Math.floor((gSum * mulSum) / shDiv)
      b[yp] = Math.floor((bSum * mulSum) / shDiv)
      a[yp] = Math.floor((aSum * mulSum) / shDiv)

      if (i === 0) {
        // skip first iteration
      } else {
        rP -= 1
        gP -= 1
        bP -= 1
        aP -= 1

        rSum -= r[rP]
        gSum -= g[gP]
        bSum -= b[bP]
        aSum -= a[aP]

        const p1 = (i + Math.min(wm, i + radius)) * height
        const p2 = (i + Math.max(0, i - radius - 1)) * height

        rP = p1
        gP = p1
        bP = p1
        aP = p1

        rSum += r[p2]
        gSum += g[p2]
        bSum += b[p2]
        aSum += a[p2]
      }

      yp += width
    }
  }

  for (i = 0; i < width; i++) {
    rP = i
    gP = i
    bP = i
    aP = i

    let rSum = r[i] * radius
    let gSum = g[i] * radius
    let bSum = b[i] * radius
    let aSum = a[i] * radius

    for (let vRadius = 1; vRadius <= radius; vRadius++) {
      rSum += r[Math.min(wm, i + vRadius) * height + i]
      gSum += g[Math.min(wm, i + vRadius) * height + i]
      bSum += b[Math.min(wm, i + vRadius) * height + i]
      aSum += a[Math.min(wm, i + vRadius) * height + i]

      if (i - vRadius >= 0) {
        rSum -= r[(i - vRadius) * height + i]
        gSum -= g[(i - vRadius) * height + i]
        bSum -= b[(i - vRadius) * height + i]
        aSum -= a[(i - vRadius) * height + i]
      }
    }

    yp = i
    for (y = 0; y < height; y++) {
      r[yp] = Math.floor((rSum * mulSum) / shDiv)
      g[yp] = Math.floor((gSum * mulSum) / shDiv)
      b[yp] = Math.floor((bSum * mulSum) / shDiv)
      a[yp] = Math.floor((aSum * mulSum) / shDiv)

      if (y === 0) {
        // skip first iteration
      } else {
        rP -= width
        gP -= width
        bP -= width
        aP -= width

        rSum -= r[rP]
        gSum -= g[gP]
        bSum -= b[bP]
        aSum -= a[aP]

        const p1 = Math.min(y + radius + 1, hm) * width + i
        const p2 = Math.max(0, y - radius - 1) * width + i

        rSum += r[p1]
        gSum += g[p1]
        bSum += b[p1]
        aSum += a[p1]

        rSum -= r[p2]
        gSum -= g[p2]
        bSum -= b[p2]
        aSum -= a[p2]
      }

      yp += width
    }
  }

  for (y = 0; y < height; y++) {
    for (x = 0; x < width; x++) {
      const idx = (y * width + x) * 4
      pixels[idx] = r[y * width + x]
      pixels[idx + 1] = g[y * width + x]
      pixels[idx + 2] = b[y * width + x]
    }
  }
}

export const applySecureBlur = (
  imageData: ImageData,
  maskData: ImageData,
  radius: number,
  mode: BlurMode,
): ImageData => {
  const { width, height, data } = imageData
  const mask = maskData.data
  const output = new ImageData(new Uint8ClampedArray(data), width, height)
  const outData = output.data

  // Find all pixels that need to be blurred
  const pixelsToBlur: number[] = []

  for (let i = 0; i < data.length; i += 4) {
    const isMarked = mask[i + 3] > 128
    const shouldBlur = mode === "marked" ? isMarked : !isMarked

    if (shouldBlur) {
      pixelsToBlur.push(i / 4)
    }
  }

  // For pixels that need blurring, we apply a localized blur
  // Using a more efficient approach: sample from original and blur locally
  if (pixelsToBlur.length > 0) {
    // Create a working copy
    const workingData = new Uint8ClampedArray(data)

    // For better performance, apply blur in two passes (horizontal + vertical)
    // But since we only blur selected pixels, we'll use a hybrid approach

    const radiusSq = radius * radius

    for (const pixelIdx of pixelsToBlur) {
      const x = pixelIdx % width
      const y = Math.floor(pixelIdx / width)

      let r = 0,
        g = 0,
        b = 0,
        count = 0

      // Optimized: check square bounds first
      const startX = Math.max(0, x - radius)
      const endX = Math.min(width - 1, x + radius)
      const startY = Math.max(0, y - radius)
      const endY = Math.min(height - 1, y + radius)

      for (let sy = startY; sy <= endY; sy++) {
        for (let sx = startX; sx <= endX; sx++) {
          const dx = sx - x
          const dy = sy - y
          if (dx * dx + dy * dy <= radiusSq) {
            const idx = (sy * width + sx) * 4
            r += workingData[idx]
            g += workingData[idx + 1]
            b += workingData[idx + 2]
            count++
          }
        }
      }

      const outIdx = pixelIdx * 4
      outData[outIdx] = count > 0 ? r / count : workingData[outIdx]
      outData[outIdx + 1] = count > 0 ? g / count : workingData[outIdx + 1]
      outData[outIdx + 2] = count > 0 ? b / count : workingData[outIdx + 2]
    }
  }

  return output
}

// Optimized blur for when ALL pixels need blurring (faster path)
export const applyFullBlur = (imageData: ImageData, radius: number): ImageData => {
  const { width, height, data } = imageData
  const output = new ImageData(new Uint8ClampedArray(data), width, height)

  fastBlur(output.data, width, height, radius)

  return output
}
