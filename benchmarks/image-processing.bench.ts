import { applySecureBlur } from "../src/utils/image-utils"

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

const createTestData = (width: number, height: number) => {
  const data = new Uint8ClampedArray(width * height * 4)
  const mask = new Uint8ClampedArray(width * height * 4)

  for (let i = 0; i < data.length; i++) {
    data[i] = Math.floor(Math.random() * 256)
  }

  const centerX = width / 2
  const centerY = height / 2
  const radius = Math.min(width, height) / 4

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const dx = x - centerX
      const dy = y - centerY
      if (dx * dx + dy * dy < radius * radius) {
        const idx = (y * width + x) * 4
        mask[idx + 3] = 255
      }
    }
  }

  return {
    image: new ImageData(data, width, height),
    mask: new ImageData(mask, width, height),
  }
}

const runBenchmark = (label: string, fn: () => void, iterations: number = 5) => {
  console.log(`\nBenchmarking: ${label}`)
  const times: number[] = []

  // Warmup
  fn()

  for (let i = 0; i < iterations; i++) {
    const start = performance.now()
    fn()
    const end = performance.now()
    times.push(end - start)
    console.log(`  Iteration ${i + 1}: ${(end - start).toFixed(2)}ms`)
  }

  const avg = times.reduce((a, b) => a + b, 0) / times.length
  console.log(`  Average: ${avg.toFixed(2)}ms`)
  return avg
}

const sizes = [
  { w: 400, h: 300, label: "Medium (400x300)" },
  { w: 800, h: 600, label: "Large (800x600)" },
]

const radii = [10, 25]

console.log("=== Image Processing Benchmarks ===")

for (const size of sizes) {
  const { image, mask } = createTestData(size.w, size.h)
  for (const r of radii) {
    runBenchmark(`${size.label} - Radius ${r}px`, () => {
      applySecureBlur(image, mask, r, "marked")
    })
  }
}
