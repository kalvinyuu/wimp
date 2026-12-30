/**
 * Image processing performance tests
 * Run with: bun test benchmarks/image-processing.test.ts
 */
import { describe, test, expect } from "bun:test"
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

  // Fill data with noise
  for (let i = 0; i < data.length; i++) {
    data[i] = Math.floor(Math.random() * 256)
  }

  // Create a marked area in the center
  const centerX = width / 2
  const centerY = height / 2
  const radius = Math.min(width, height) / 4

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const dx = x - centerX
      const dy = y - centerY
      if (dx * dx + dy * dy < radius * radius) {
        const idx = (y * width + x) * 4
        mask[idx + 3] = 255 // Alpha channel for mask
      }
    }
  }

  return {
    image: new ImageData(data, width, height),
    mask: new ImageData(mask, width, height),
  }
}

describe("applySecureBlur Performance", () => {
  const sizes = [
    { w: 400, h: 300, label: "Medium (400x300)" },
    { w: 800, h: 600, label: "Large (800x600)" },
  ]

  const radii = [10, 25]

  for (const size of sizes) {
    const { image, mask } = createTestData(size.w, size.h)

    for (const r of radii) {
      test(`${size.label} - Radius ${r}px completes without error`, () => {
        const start = performance.now()
        const result = applySecureBlur(image, mask, r, "marked")
        const end = performance.now()

        expect(result).toBeDefined()
        expect(result.width).toBe(size.w)
        expect(result.height).toBe(size.h)
        expect(end - start).toBeLessThan(5000) // Should complete in less than 5 seconds
      })
    }
  }
})
