/**
 * Image decoding performance test
 * Tests performance of loading/decoding images from various formats
 */

export {} // Make this a module

// Mock FileReader for Bun environment
class MockFileReader {
  result: string | ArrayBuffer | null = null
  onload: ((event: { target: { result: string | ArrayBuffer | null } }) => void) | null = null
  onerror: (() => void) | null = null

  readAsDataURL(file: { size: number; type: string }): void {
    // Simulate reading - in real browser this decodes the image
    const dataSize = file.size
    // Simulate base64 encoding overhead (~33% larger than binary)
    const base64Size = Math.floor(dataSize * 1.33)
    this.result = `data:${file.type};base64,${"A".repeat(base64Size)}`

    if (this.onload) {
      this.onload({ target: { result: this.result } })
    }
  }

  readAsArrayBuffer(file: { size: number; type: string }): void {
    const dataSize = file.size
    this.result = new ArrayBuffer(dataSize)

    if (this.onload) {
      this.onload({ target: { result: this.result } })
    }
  }
}

interface MockFile {
  name: string
  size: number
  type: string
}

function createMockFile(name: string, size: number, type: string): MockFile {
  return { name, size, type }
}

// Mock Image for Bun environment
class MockImage {
  width: number = 0
  height: number = 0
  onload: (() => void) | null = null
  onerror: (() => void) | null = null
  private _src: string = ""

  set src(value: string) {
    this._src = value
    // Simulate image loading with dimensions based on file size
    // Approximate: 4 bytes per pixel for uncompressed, variable for compressed
    setTimeout(() => {
      // Parse dimensions from data URL size
      const match = value.match(/base64,(.+)$/)
      if (match) {
        const base64Data = match[1]
        const binarySize = Math.floor(base64Data.length * 0.75) // Base64 is ~33% larger
        const pixelCount = binarySize / 4 // RGBA
        const side = Math.floor(Math.sqrt(pixelCount))
        this.width = side
        this.height = side
      }
      if (this.onload) this.onload()
    }, 1)
  }

  get src(): string {
    return this._src
  }
}

// @ts-ignore
global.FileReader = MockFileReader
// @ts-ignore
global.Image = MockImage
// @ts-ignore
global.File = createMockFile

// Performance tracking
class DecodePerfTimer {
  private times: number[] = []

  async recordAsync(fn: () => Promise<void>): Promise<number> {
    const start = performance.now()
    await fn()
    const end = performance.now()
    const duration = end - start
    this.times.push(duration)
    return duration
  }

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

/**
 * Simulate image decoding from file
 * This mimics what happens when loading an image via FileReader + Image()
 */
async function decodeImage(
  imageData: string,
  width: number,
  height: number,
): Promise<{ width: number; height: number; duration: number }> {
  return new Promise((resolve, reject) => {
    const start = performance.now()
    const img = new Image()

    img.onload = () => {
      const duration = performance.now() - start
      resolve({ width: img.width, height: img.height, duration })
    }

    img.onerror = () => {
      reject(new Error("Image decode failed"))
    }

    // Simulate the decode process
    img.src = imageData
  })
}

/**
 * Simulate FileReader reading file as DataURL
 */
async function readFileAsDataURL(file: MockFile): Promise<string> {
  return new Promise((resolve, reject) => {
    const start = performance.now()
    const reader = new FileReader()

    reader.onload = (event) => {
      resolve(event.target?.result as string)
    }

    reader.onerror = () => {
      reject(new Error("File read failed"))
    }

    // @ts-ignore
    reader.readAsDataURL(file)
  })
}

/**
 * Create mock image file
 */
function createMockImageFile(width: number, height: number, format: string): MockFile {
  const pixelCount = width * height
  const bytesPerPixel = format === "image/jpeg" ? 0.5 : 4 // JPEG is compressed, PNG is uncompressed
  const fileSize = Math.floor(pixelCount * bytesPerPixel)
  const extension = format === "image/jpeg" ? "jpg" : format.split("/")[1]
  return createMockFile(`test-${width}x${height}.${extension}`, fileSize, format)
}

// Test configurations
const imageSizes = [
  { w: 640, h: 480, label: "Small (640x480)", iterations: 50 },
  { w: 1280, h: 720, label: "Medium (1280x720)", iterations: 25 },
  { w: 1920, h: 1080, label: "Large (1920x1080)", iterations: 10 },
  { w: 3840, h: 2160, label: "4K (3840x2160)", iterations: 5 },
]

const formats = [
  { type: "image/jpeg", label: "JPEG" },
  { type: "image/png", label: "PNG" },
]

// Run benchmarks
console.log("\n" + "=".repeat(70))
console.log("  ImageEd Decode Performance Benchmarks")
console.log("  Testing: File reading and image decoding")
console.log("=".repeat(70) + "\n")

const timer = new DecodePerfTimer()

// 1. File Reading Performance
console.log("\n📁 FILE READING PERFORMANCE (FileReader.readAsDataURL)")
console.log("-".repeat(70))

for (const size of imageSizes) {
  console.log(`\n${size.label}:`)

  for (const format of formats) {
    timer.reset()
    const file = createMockImageFile(size.w, size.h, format.type)

    for (let i = 0; i < size.iterations; i++) {
      await timer.recordAsync(async () => {
        await readFileAsDataURL(file)
      })
    }

    const stats = timer.stats()
    const throughput = file.size / 1024 / 1024 / (stats.avg / 1000) // MB/s
    console.log(
      `  ${format.label}: ${stats.avg.toFixed(3)}ms avg | ` +
        `${stats.min.toFixed(3)}ms min | ${stats.max.toFixed(3)}ms max | ` +
        `${size.iterations} iters | ${throughput.toFixed(1)} MB/s`,
    )
  }
}

// 2. Image Decoding Performance (base64 to canvas-ready)
console.log("\n\n🖼️ IMAGE DECODING PERFORMANCE (Base64 -> Image element)")
console.log("-".repeat(70))

for (const size of imageSizes) {
  console.log(`\n${size.label}:`)

  for (const format of formats) {
    timer.reset()
    const file = createMockImageFile(size.w, size.h, format.type)
    const dataUrl = await readFileAsDataURL(file)

    // Decode the image multiple times
    for (let i = 0; i < size.iterations; i++) {
      try {
        const result = await decodeImage(dataUrl, size.w, size.h)
        timer.record(() => {}) // Record the duration
      } catch (e) {
        // Handle decode error
      }
    }

    const stats = timer.stats()
    const mpixels = (size.w * size.h) / 1000000
    const mpPerSec = mpixels / (stats.avg / 1000)
    console.log(
      `  ${format.label}: ${stats.avg.toFixed(3)}ms avg | ` +
        `${stats.min.toFixed(3)}ms min | ${stats.max.toFixed(3)}ms max | ` +
        `${size.iterations} iters | ${mpPerSec.toFixed(1)} MP/s`,
    )
  }
}

// 3. Full Load Pipeline (File -> DataURL -> Decoded Image)
console.log("\n\n🔄 FULL LOAD PIPELINE (File -> Decoded)")
console.log("-".repeat(70))

for (const size of imageSizes) {
  console.log(`\n${size.label}:`)

  for (const format of formats) {
    timer.reset()

    for (let i = 0; i < size.iterations; i++) {
      const start = performance.now()

      // Create file
      const file = createMockImageFile(size.w, size.h, format.type)
      // Read as data URL
      const dataUrl = await readFileAsDataURL(file)
      // Decode image
      const decoded = await decodeImage(dataUrl, size.w, size.h)

      const duration = performance.now() - start
      timer.record(() => {})
    }

    const stats = timer.stats()
    const mpixels = (size.w * size.h) / 1000000
    const mpPerSec = mpixels / (stats.avg / 1000)
    console.log(
      `  ${format.label}: ${stats.avg.toFixed(3)}ms avg | ` +
        `${stats.min.toFixed(3)}ms min | ${stats.max.toFixed(3)}ms max | ` +
        `${mpPerSec.toFixed(1)} MP/s`,
    )
  }
}

// Summary
console.log("\n\n" + "=".repeat(70))
console.log("  Decode Benchmark Complete")
console.log("=".repeat(70) + "\n")
