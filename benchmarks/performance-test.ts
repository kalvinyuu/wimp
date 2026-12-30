/**
 * Performance benchmarks for image resizing, scaling, and canvas operations
 * Run with: bun run benchmarks/performance-test.ts
 */

// Performance tracking utilities
class PerformanceTimer {
  private times: number[] = []

  record(fn: () => void): number {
    const start = performance.now()
    fn()
    const end = performance.now()
    const duration = end - start
    this.times.push(duration)
    return duration
  }

  stats(): { min: number; max: number; avg: number; median: number; total: number } {
    const sorted = [...this.times].sort((a, b) => a - b)
    const sum = sorted.reduce((a, b) => a + b, 0)
    return {
      min: sorted[0],
      max: sorted[sorted.length - 1],
      avg: sum / sorted.length,
      median: sorted[Math.floor(sorted.length / 2)],
      total: sum,
    }
  }

  reset() {
    this.times = []
  }
}

// Mock ImageData for Bun environment
class MockImageData {
  data: Uint8ClampedArray
  width: number
  height: number
  constructor(data: Uint8ClampedArray, width: number, height: number) {
    this.data = data
    this.width = width
    this.height = height
  }
}

// @ts-ignore
global.ImageData = MockImageData

// Mock Canvas API
class MockCanvasContext {
  private width: number
  private height: number
  private imageData: ImageData
  public imageSmoothingEnabled: boolean = true
  public imageSmoothingQuality: string = "high"

  constructor(width: number, height: number) {
    this.width = width
    this.height = height
    this.imageData = new ImageData(new Uint8ClampedArray(width * height * 4), width, height)
    // Fill with random data
    for (let i = 0; i < this.imageData.data.length; i++) {
      this.imageData.data[i] = Math.floor(Math.random() * 256)
    }
  }

  getImageData(x: number, y: number, w: number, h: number): ImageData {
    return new ImageData(
      new Uint8ClampedArray(w * h * 4).map(() => Math.floor(Math.random() * 256)),
      w,
      h,
    )
  }

  putImageData(data: ImageData, x: number, y: number): void {
    // Simulate putting image data - copy operation
    const size = data.data.length
    for (let i = 0; i < size; i += 4) {
      // Simulate memory copy
    }
  }

  drawImage(
    source: any,
    sx: number,
    sy: number,
    sw?: number,
    sh?: number,
    dx?: number,
    dy?: number,
    dw?: number,
    dh?: number,
  ): void {
    // Simulate drawing with simple pixel iteration
    const targetW = dw || sw || 100
    const targetH = dh || sh || 100
    const iterations = targetW * targetH

    // Simulate bilinear resize by iterating pixels
    for (let i = 0; i < iterations; i++) {
      // Simulate pixel blending operations
      const r = Math.floor(Math.random() * 256)
      const g = Math.floor(Math.random() * 256)
      const b = Math.floor(Math.random() * 256)
      const a = 255
    }
  }

  clearRect(x: number, y: number, w: number, h: number): void {
    // Simulate clearing - iterating through pixels
    const pixels = w * h
    for (let i = 0; i < pixels; i++) {
      // Clear operation
    }
  }
}

class MockCanvas {
  width: number
  height: number
  private ctx: MockCanvasContext

  constructor(width: number, height: number) {
    this.width = width
    this.height = height
    this.ctx = new MockCanvasContext(width, height)
  }

  getContext(type: string): MockCanvasContext | null {
    if (type === "2d") return this.ctx
    return null
  }
}

// @ts-ignore
global.document = {
  createElement: (tag: string): MockCanvas | Record<string, unknown> => {
    if (tag === "canvas") {
      return new MockCanvas(800, 600)
    }
    return {}
  },
} as Document

// Benchmark Functions

/**
 * Simulate canvas image scaling operation (used in export)
 */
function scaleCanvasImage(
  sourceWidth: number,
  sourceHeight: number,
  scale: number,
): { width: number; height: number; pixelCount: number } {
  const tempCanvas = new MockCanvas(
    Math.floor(sourceWidth * scale),
    Math.floor(sourceHeight * scale),
  )
  const tempCtx = tempCanvas.getContext("2d")

  if (tempCtx) {
    tempCtx.imageSmoothingEnabled = true
    tempCtx.imageSmoothingQuality = "high"
    tempCtx.drawImage(
      null,
      0,
      0,
      sourceWidth,
      sourceHeight,
      0,
      0,
      tempCanvas.width,
      tempCanvas.height,
    )
  }

  return {
    width: tempCanvas.width,
    height: tempCanvas.height,
    pixelCount: tempCanvas.width * tempCanvas.height,
  }
}

/**
 * Simulate crop operation
 */
function applyCrop(
  canvasWidth: number,
  canvasHeight: number,
  cropX: number,
  cropY: number,
  cropWidth: number,
  cropHeight: number,
): { width: number; height: number; dataSize: number } {
  const canvas = new MockCanvas(canvasWidth, canvasHeight)
  const ctx = canvas.getContext("2d")

  if (!ctx) throw new Error("No context")

  const data = ctx.getImageData(cropX, cropY, cropWidth, cropHeight)

  const tempCanvas = new MockCanvas(cropWidth, cropHeight)
  const tempCtx = tempCanvas.getContext("2d")

  if (tempCtx) {
    tempCtx.putImageData(data, 0, 0)
  }

  canvas.width = cropWidth
  canvas.height = cropHeight

  if (ctx) {
    ctx.drawImage(tempCanvas, 0, 0)
  }

  return {
    width: cropWidth,
    height: cropHeight,
    dataSize: cropWidth * cropHeight * 4,
  }
}

/**
 * Simulate canvas history save operation
 */
function saveCanvasState(canvasWidth: number, canvasHeight: number): ImageData {
  const canvas = new MockCanvas(canvasWidth, canvasHeight)
  const ctx = canvas.getContext("2d")
  if (!ctx) throw new Error("No context")
  return ctx.getImageData(0, 0, canvas.width, canvas.height)
}

/**
 * Simulate undo operation
 */
function undoCanvas(history: ImageData[], historyIndex: number): number {
  if (historyIndex > 0) {
    const prevIndex = historyIndex - 1
    const data = history[prevIndex]
    const canvas = new MockCanvas(data.width, data.height)
    const ctx = canvas.getContext("2d")
    if (ctx) {
      ctx.putImageData(data, 0, 0)
    }
    return prevIndex
  }
  return historyIndex
}

/**
 * Simulate resize handle detection (used during crop resize)
 */
function getResizeHandle(
  mouseX: number,
  mouseY: number,
  rect: { x: number; y: number; width: number; height: number } | null,
  tolerance: number = 6,
): string | null {
  if (!rect) return null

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

/**
 * Simulate bound coordinates check
 */
function boundCoordinates(
  x: number,
  y: number,
  canvasWidth: number,
  canvasHeight: number,
): { x: number; y: number } {
  return {
    x: Math.max(0, Math.min(x, canvasWidth)),
    y: Math.max(0, Math.min(y, canvasHeight)),
  }
}

// Run benchmarks
console.log("\n" + "=".repeat(70))
console.log("  ImageEd Performance Benchmarks")
console.log("  Testing: Canvas Scaling, Cropping, and History Operations")
console.log("=".repeat(70) + "\n")

const timer = new PerformanceTimer()

// Test data with adjusted iterations based on size
const imageSizes = [
  { w: 640, h: 480, label: "Small (640x480)", iterations: 100 },
  { w: 1280, h: 720, label: "Medium (1280x720)", iterations: 50 },
  { w: 1920, h: 1080, label: "Large (1920x1080)", iterations: 20 },
  { w: 3840, h: 2160, label: "4K (3840x2160)", iterations: 10 },
]

const scaleFactors = [0.5, 1.0, 1.5, 2.0]

// 1. Canvas Scaling Performance
console.log("\n📏 CANVAS SCALING PERFORMANCE")
console.log("-".repeat(70))

for (const size of imageSizes) {
  console.log(`\n${size.label}:`)
  for (const scale of scaleFactors) {
    timer.reset()
    for (let i = 0; i < size.iterations; i++) {
      timer.record(() => scaleCanvasImage(size.w, size.h, scale))
    }
    const stats = timer.stats()
    console.log(
      `  Scale ${scale.toFixed(1)}x: ${stats.avg.toFixed(3)}ms avg | ` +
        `${stats.min.toFixed(3)}ms min | ${stats.max.toFixed(3)}ms max | ` +
        `${size.iterations} iterations`,
    )
  }
}

// 2. Canvas Cropping Performance
console.log("\n\n✂️ CANVAS CROPPING PERFORMANCE")
console.log("-".repeat(70))

for (const size of imageSizes) {
  console.log(`\n${size.label}:`)
  const cropSizes = [
    { w: size.w * 0.25, h: size.h * 0.25, label: "25%" },
    { w: size.w * 0.5, h: size.h * 0.5, label: "50%" },
    { w: size.w * 0.75, h: size.h * 0.75, label: "75%" },
  ]

  for (const crop of cropSizes) {
    timer.reset()
    for (let i = 0; i < size.iterations; i++) {
      timer.record(() => applyCrop(size.w, size.h, 0, 0, Math.floor(crop.w), Math.floor(crop.h)))
    }
    const stats = timer.stats()
    console.log(
      `  Crop ${crop.label}: ${stats.avg.toFixed(3)}ms avg | ` +
        `${stats.min.toFixed(3)}ms min | ${stats.max.toFixed(3)}ms max | ` +
        `${size.iterations} iterations`,
    )
  }
}

// 3. Canvas History Performance
console.log("\n\n📝 CANVAS HISTORY PERFORMANCE")
console.log("-".repeat(70))

for (const size of imageSizes) {
  console.log(`\n${size.label}:`)

  // Save state benchmark
  timer.reset()
  for (let i = 0; i < size.iterations; i++) {
    timer.record(() => saveCanvasState(size.w, size.h))
  }
  const saveStats = timer.stats()
  console.log(
    `  Save State: ${saveStats.avg.toFixed(3)}ms avg | ` +
      `${saveStats.min.toFixed(3)}ms min | ${saveStats.max.toFixed(3)}ms max | ` +
      `${size.iterations} iterations`,
  )

  // Undo benchmark
  const historyCount = 10
  const history: ImageData[] = []
  for (let i = 0; i < historyCount; i++) {
    history.push(saveCanvasState(size.w, size.h))
  }

  timer.reset()
  for (let i = 0; i < size.iterations; i++) {
    timer.record(() => undoCanvas(history, historyCount - 1))
  }
  const undoStats = timer.stats()
  console.log(
    `  Undo Op:    ${undoStats.avg.toFixed(3)}ms avg | ` +
      `${undoStats.min.toFixed(3)}ms min | ${undoStats.max.toFixed(3)}ms max | ` +
      `${size.iterations} iterations`,
  )
}

// 4. Interaction Performance (Resize Handle Detection)
console.log("\n\n🎯 INTERACTION PERFORMANCE")
console.log("-".repeat(70))

const rect = { x: 100, y: 100, width: 400, height: 300 }
const interactionIterations = 1000
timer.reset()
for (let i = 0; i < interactionIterations; i++) {
  timer.record(() => {
    getResizeHandle(100, 100, rect) // nw corner
    getResizeHandle(500, 100, rect) // ne corner
    getResizeHandle(100, 400, rect) // sw corner
    getResizeHandle(500, 400, rect) // se corner
    getResizeHandle(300, 250, rect) // inside
  })
}
const handleStats = timer.stats()
console.log(`\nResize Handle Detection:`)
console.log(
  `  ${handleStats.avg.toFixed(3)}ms avg | ` +
    `${handleStats.min.toFixed(3)}ms min | ${handleStats.max.toFixed(3)}ms max | ` +
    `${interactionIterations * 5} checks (${interactionIterations} iterations)`,
)

// Bound coordinates benchmark
timer.reset()
for (let i = 0; i < interactionIterations; i++) {
  timer.record(() => {
    boundCoordinates(Math.random() * 1000, Math.random() * 1000, 800, 600)
  })
}
const boundStats = timer.stats()
console.log(`\nCoordinate Bounding:`)
console.log(
  `  ${boundStats.avg.toFixed(3)}ms avg | ` +
    `${boundStats.min.toFixed(3)}ms min | ${boundStats.max.toFixed(3)}ms max | ` +
    `${interactionIterations} iterations`,
)

// 5. Throughput Test
console.log("\n\n🚀 THROUGHPUT TEST")
console.log("-".repeat(70))

const throughputSizes = [
  { w: 1280, h: 720, label: "720p" },
  { w: 1920, h: 1080, label: "1080p" },
  { w: 3840, h: 2160, label: "4K" },
]

for (const size of throughputSizes) {
  const startTime = performance.now()
  let ops = 0
  const duration = 1000 // Run for 1 second

  while (performance.now() - startTime < duration) {
    scaleCanvasImage(size.w, size.h, 1.0)
    ops++
  }

  const elapsed = performance.now() - startTime
  const opsPerSec = (ops / elapsed) * 1000
  const pixelsPerSec = (opsPerSec * size.w * size.h) / 1000000 // MP/s

  console.log(`\n${size.label} (${size.w}x${size.h}):`)
  console.log(`  Operations/sec: ${opsPerSec.toFixed(1)}`)
  console.log(`  Throughput: ${pixelsPerSec.toFixed(1)} MP/s`)
}

// Summary
console.log("\n\n" + "=".repeat(70))
console.log("  Benchmark Complete")
console.log("=".repeat(70) + "\n")
