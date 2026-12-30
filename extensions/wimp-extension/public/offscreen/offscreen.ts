import type { CanvasOperation, CanvasResult, CanvasOperationData, FilterType } from "../shared/types"

const canvas = document.getElementById("canvas") as HTMLCanvasElement
const ctx = canvas.getContext("2d")!

let currentImage: HTMLImageElement | null = null
const history: ImageData[] = []
const historyIndex = -1
const MAX_HISTORY = 20

chrome.runtime.onMessage.addListener(
  (message: { target: string; operation: CanvasOperation }, _sender, sendResponse) => {
    if (message.target === "offscreen") {
      handleCanvasOperation(message.operation)
        .then(sendResponse)
        .catch((error) => sendResponse({ 
          id: message.operation.id, 
          success: false, 
          error: error.message 
        }))
      return true
    }
  }
)

async function handleCanvasOperation(operation: CanvasOperation): Promise<CanvasResult> {
  try {
    const result = await processOperation(operation)
    return result
  } catch (error) {
    return {
      id: operation.id,
      success: false,
      error: error instanceof Error ? error.message : "Unknown error"
    }
  }
}

async function processOperation(operation: CanvasOperation): Promise<CanvasResult> {
  const { type, data } = operation
  
  switch (type) {
    case "load-image":
      return await loadImage(data)
    case "apply-filter":
      return applyFilter(data.filter!, data)
    case "apply-blur":
      return applyBlur(data.blurRadius || 10, data)
    case "apply-crop":
      return applyCrop(data.cropRect!, data)
    case "apply-rotate":
      return applyRotation(data.rotation || 0, data)
    case "apply-flip":
      return applyFlip(!!data.flipHorizontal, !!data.flipVertical, data)
    case "apply-draw":
      return applyDraw(data.drawData!, data)
    case "get-image-data":
      return getImageData()
    case "export-image":
      return await exportImage(data.exportFormat || "png", data.exportQuality || 0.92)
    default:
      return { id: operation.id, success: false, error: `Unknown operation: ${type}` }
  }
}

async function loadImage(data: CanvasOperationData): Promise<CanvasResult> {
  let imageSource: string | Blob
  
  if (data.imageBlob) {
    const blob = new Blob([data.imageBlob], { type: "image/png" })
    imageSource = URL.createObjectURL(blob)
  } else if (data.imageUrl) {
    imageSource = data.imageUrl
  } else {
    return { id: "load-image", success: false, error: "No image source provided" }
  }
  
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => {
      canvas.width = img.width
      canvas.height = img.height
      ctx.drawImage(img, 0, 0)
      currentImage = img
      
      history.length = 0
      saveToHistory()
      
      resolve({
        id: "load-image",
        success: true,
        imageData: {
          width: canvas.width,
          height: canvas.height,
          data: ctx.getImageData(0, 0, canvas.width, canvas.height).data
        }
      })
    }
    img.onerror = () => {
      resolve({ id: "load-image", success: false, error: "Failed to load image" })
    }
    img.src = imageSource
  })
}

function applyFilter(filter: FilterType, _data: CanvasOperationData): CanvasResult {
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
    case "saturate":
      for (let i = 0; i < data.length; i += 4) {
        const gray = (data[i] + data[i + 1] + data[i + 2]) / 3
        data[i] = Math.min(255, gray + (data[i] - gray) * 1.5)
        data[i + 1] = Math.min(255, gray + (data[i + 1] - gray) * 1.5)
        data[i + 2] = Math.min(255, gray + (data[i + 2] - gray) * 1.5)
      }
      break
  }
  
  ctx.putImageData(imageData, 0, 0)
  
  return {
    id: "apply-filter",
    success: true,
    imageData: {
      width: canvas.width,
      height: canvas.height,
      data
    }
  }
}

function applyBlur(radius: number, _data: CanvasOperationData): CanvasResult {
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
  
  return {
    id: "apply-blur",
    success: true,
    imageData: {
      width,
      height,
      data
    }
  }
}

function applyCrop(
  rect: { x: number; y: number; width: number; height: number },
  _data: CanvasOperationData
): CanvasResult {
  saveToHistory()
  
  const imageData = ctx.getImageData(rect.x, rect.y, rect.width, rect.height)
  canvas.width = rect.width
  canvas.height = rect.height
  ctx.putImageData(imageData, 0, 0)
  
  return {
    id: "apply-crop",
    success: true,
    imageData: {
      width: rect.width,
      height: rect.height,
      data: imageData.data
    }
  }
}

function applyRotation(degrees: number, _data: CanvasOperationData): CanvasResult {
  saveToHistory()
  
  const radians = (degrees * Math.PI) / 180
  const sin = Math.abs(Math.sin(radians))
  const cos = abs(Math.cos(radians))
  
  const newWidth = canvas.width * cos + canvas.height * sin
  const newHeight = canvas.width * sin + canvas.height * cos
  
  const tempCanvas = document.createElement("canvas")
  tempCanvas.width = canvas.width
  tempCanvas.height = canvas.height
  tempCanvas.getContext("2d")!.drawImage(canvas, 0, 0)
  
  canvas.width = newWidth
  canvas.height = newHeight
  
  ctx.translate(newWidth / 2, newHeight / 2)
  ctx.rotate(radians)
  ctx.drawImage(tempCanvas, -canvas.width / 2, -canvas.height / 2)
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  
  return {
    id: "apply-rotate",
    success: true,
    imageData: {
      width: canvas.width,
      height: canvas.height,
      data: ctx.getImageData(0, 0, canvas.width, canvas.height).data
    }
  }
}

function applyFlip(horizontal: boolean, vertical: boolean, _data: CanvasOperationData): CanvasResult {
  saveToHistory()
  
  ctx.translate(
    horizontal ? canvas.width : 0,
    vertical ? canvas.height : 0
  )
  ctx.scale(horizontal ? -1 : 1, vertical ? -1 : 1)
  ctx.drawImage(canvas, 0, 0)
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  
  return {
    id: "apply-flip",
    success: true,
    imageData: {
      width: canvas.width,
      height: canvas.height,
      data: ctx.getImageData(0, 0, canvas.width, canvas.height).data
    }
  }
}

function applyDraw(drawData: { tool: string; color: string; size: number; points: Array<{ x: number; y: number }> }, _data: CanvasOperationData): Result {
  saveToHistory()
  
  ctx.strokeStyle = drawData.color
  ctx.lineWidth = drawData.size
  ctx.lineCap = "round"
  ctx.lineJoin = "round"
  
  if (drawData.tool === "eraser") {
    ctx.globalCompositeOperation = "destination-out"
  } else {
    ctx.globalCompositeOperation = "source-over"
  }
  
  ctx.beginPath()
  if (drawData.points.length > 0) {
    ctx.moveTo(drawData.points[0].x, drawData.points[0].y)
    for (let i = 1; i < drawData.points.length; i++) {
      ctx.lineTo(drawData.points[i].x, drawData.points[i].y)
    }
  }
  ctx.stroke()
  ctx.globalCompositeOperation = "source-over"
  
  return {
    id: "apply-draw",
    success: true,
    imageData: {
      width: canvas.width,
      height: canvas.height,
      data: ctx.getImageData(0, 0, canvas.width, canvas.height).data
    }
  }
}

function getImageData(): CanvasResult {
  return {
    id: "get-image-data",
    success: true,
    imageData: {
      width: canvas.width,
      height: canvas.height,
      data: ctx.getImageData(0, 0, canvas.width, canvas.height).data
    }
  }
}

async function exportImage(format: "png" | "jpeg" | "webp", quality: number): Promise<CanvasResult> {
  const mimeType = `image/${format}`
  const dataUrl = canvas.toDataURL(mimeType, quality)
  
  const response = await fetch(dataUrl)
  const blob = await response.blob()
  
  return {
    id: "export-image",
    success: true,
    imageUrl: dataUrl,
    imageBlob: blob
  }
}

function saveToHistory() {
  if (history.length >= MAX_HISTORY) {
    history.shift()
  }
  history.push(ctx.getImageData(0, 0, canvas.width, canvas.height))
}

function abs(n: number): number {
  return n < 0 ? -n : n
}

type Result = CanvasResult
