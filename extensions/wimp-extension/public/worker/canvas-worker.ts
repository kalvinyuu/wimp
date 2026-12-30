let canvas: OffscreenCanvas | null = null
let ctx: OffscreenCanvasRenderingContext2D | null = null

const undoHistory: ImageData[] = []
const MAX_HISTORY = 20

self.onmessage = async (e: MessageEvent) => {
  const { id, type, data } = e.data

  try {
    let result: unknown

    switch (type) {
      case "init-canvas":
        canvas = new OffscreenCanvas(data.width, data.height)
        ctx = canvas.getContext("2d")
        result = { success: true }
        break

      case "load-image":
        result = await loadImage(data)
        break

      case "apply-filter":
        result = applyFilter(data.filter)
        break

      case "apply-blur":
        result = applyBlur(data.radius || 5)
        break

      case "crop":
        result = crop(data.rect)
        break

      case "rotate":
        result = rotate(data.degrees)
        break

      case "flip":
        result = flip(data.horizontal, data.vertical)
        break

      case "get-image-data":
        if (!canvas || !ctx) throw new Error("Canvas not initialized")
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
        result = {
          success: true,
          width: canvas.width,
          height: canvas.height,
          data: imageData.data
        }
        break

      case "export-image":
        result = await exportImage(data.format || "png", data.quality || 0.92)
        break

      case "undo":
        result = undo()
        break

      case "redo":
        result = redo()
        break

      default:
        throw new Error(`Unknown operation: ${type}`)
    }

    self.postMessage({ id, success: true, result })
  } catch (error) {
    self.postMessage({
      id,
      success: false,
      error: error instanceof Error ? error.message : "Unknown error"
    })
  }
}

function saveToHistory() {
  if (!canvas || !ctx) return
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
  if (undoHistory.length >= MAX_HISTORY) {
    undoHistory.shift()
  }
  undoHistory.push(imageData)
}

function undo() {
  if (undoHistory.length === 0 || !ctx) return { success: false, error: "Nothing to undo" }
  const imageData = undoHistory.pop()!
  if (canvas) {
    canvas.width = imageData.width
    canvas.height = imageData.height
    ctx.putImageData(imageData, 0, 0)
  }
  return { success: true }
}

function redo() {
  return { success: false, error: "Redo not implemented yet" }
}

async function loadImage(data: { url?: string; blob?: ArrayBuffer }): Promise<unknown> {
  if (!canvas || !ctx) throw new Error("Canvas not initialized")

  let imageBitmap: ImageBitmap

  if (data.blob) {
    const blob = new Blob([data.blob], { type: "image/png" })
    imageBitmap = await createImageBitmap(blob)
  } else if (data.url) {
    const response = await fetch(data.url)
    const blob = await response.blob()
    imageBitmap = await createImageBitmap(blob)
  } else {
    throw new Error("No image source provided")
  }

  canvas.width = imageBitmap.width
  canvas.height = imageBitmap.height
  ctx.drawImage(imageBitmap, 0, 0)
  saveToHistory()

  return {
    success: true,
    width: canvas.width,
    height: canvas.height
  }
}

function applyFilter(filter: string): unknown {
  if (!canvas || !ctx) throw new Error("Canvas not initialized")
  saveToHistory()

  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
  const data = imageData.data

  switch (filter) {
    case "grayscale":
      for (let i = 0; i < data.length; i += 4) {
        const avg = (data[i] + data[i + 1] + data[i + 2]) / 3
        data[i] = data[i + 1] = data[i + 2] = avg
      }
      break
    case "sepia":
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i], g = data[i + 1], b = data[i + 2]
        data[i] = Math.min(255, r * 0.393 + g * 0.769 + b * 0.189)
        data[i + 1] = Math.min(255, r * 0.349 + g * 0.686 + b * 0.168)
        data[i + 2] = Math.min(255, r * 0.272 + g * 0.534 + b * 0.131)
      }
      break
    case "invert":
      for (let i = 0; i < data.length; i += 4) {
        data[i] = 255 - data[i]
        data[i + 1] = 255 - data[i + 1]
        data[i + 2] = 255 - data[i + 2]
      }
      break
    case "brightness":
      for (let i = 0; i < data.length; i += 4) {
        data[i] = Math.min(255, data[i] * 1.2)
        data[i + 1] = Math.min(255, data[i + 1] * 1.2)
        data[i + 2] = Math.min(255, data[i + 2] * 1.2)
      }
      break
    case "contrast":
      for (let i = 0; i < data.length; i += 4) {
        data[i] = Math.min(255, Math.max(0, (data[i] - 128) * 1.3 + 128))
        data[i + 1] = Math.min(255, Math.max(0, (data[i + 1] - 128) * 1.3 + 128))
        data[i + 2] = Math.min(255, Math.max(0, (data[i + 2] - 128) * 1.3 + 128))
      }
      break
  }

  ctx.putImageData(imageData, 0, 0)
  return { success: true }
}

function applyBlur(radius: number): unknown {
  if (!canvas || !ctx) throw new Error("Canvas not initialized")
  saveToHistory()

  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
  const data = imageData.data
  const width = canvas.width
  const height = canvas.height
  const tempData = new Uint8ClampedArray(data)

  for (let y = radius; y < height - radius; y++) {
    for (let x = radius; x < width - radius; x++) {
      let r = 0, g = 0, b = 0, count = 0
      for (let dy = -radius; dy <= radius; dy++) {
        for (let dx = -radius; dx <= radius; dx++) {
          const idx = ((y + dy) * width + (x + dx)) * 4
          r += tempData[idx]
          g += tempData[idx + 1]
          b += tempData[idx + 2]
          count++
        }
      }
      const idx = (y * width + x) * 4
      data[idx] = r / count
      data[idx + 1] = g / count
      data[idx + 2] = b / count
    }
  }

  ctx.putImageData(imageData, 0, 0)
  return { success: true }
}

function crop(rect: { x: number; y: number; width: number; height: number }): unknown {
  if (!canvas || !ctx) throw new Error("Canvas not initialized")
  saveToHistory()

  const imageData = ctx.getImageData(rect.x, rect.y, rect.width, rect.height)
  canvas.width = rect.width
  canvas.height = rect.height
  ctx.putImageData(imageData, 0, 0)

  return { success: true, width: rect.width, height: rect.height }
}

function rotate(degrees: number): unknown {
  if (!canvas || !ctx) throw new Error("Canvas not initialized")
  saveToHistory()

  const radians = (degrees * Math.PI) / 180
  const sin = Math.abs(Math.sin(radians))
  const cos = Math.abs(Math.cos(radians))
  const newWidth = canvas.width * cos + canvas.height * sin
  const newHeight = canvas.width * sin + canvas.height * cos

  const tempCanvas = new OffscreenCanvas(canvas.width, canvas.height)
  const tempCtx = tempCanvas.getContext("2d")!
  tempCtx.drawImage(canvas, 0, 0)

  canvas.width = newWidth
  canvas.height = newHeight
  ctx.translate(newWidth / 2, newHeight / 2)
  ctx.rotate(radians)
  ctx.drawImage(tempCanvas, -tempCanvas.width / 2, -tempCanvas.height / 2)
  ctx.setTransform(1, 0, 0, 1, 0, 0)

  return { success: true, width: canvas.width, height: canvas.height }
}

function flip(horizontal: boolean, vertical: boolean): unknown {
  if (!canvas || !ctx) throw new Error("Canvas not initialized")
  saveToHistory()

  ctx.translate(
    horizontal ? canvas.width : 0,
    vertical ? canvas.height : 0
  )
  ctx.scale(horizontal ? -1 : 1, vertical ? -1 : 1)
  ctx.drawImage(canvas, 0, 0)
  ctx.setTransform(1, 0, 0, 1, 0, 0)

  return { success: true }
}

async function exportImage(format: string, quality: number): Promise<unknown> {
  if (!canvas) throw new Error("Canvas not initialized")

  const blob = await canvas.convertToBlob({
    type: `image/${format}`,
    quality
  })

  return {
    success: true,
    blob: blob,
    url: URL.createObjectURL(blob)
  }
}
