import { useCallback } from "preact/hooks"
import type { FunctionComponent } from "preact"
import type { Filter } from "../../types/wimp"
import {
  saveCanvasState,
  currentFilter,
  setCurrentFilter,
  getActiveLayerCanvas,
  compositeLayers,
  sharpenAmount,
  vignetteAmount,
  posterizeLevels,
  thresholdLevel,
  setSharpenAmount,
  setVignetteAmount,
  setPosterizeLevels,
  setThresholdLevel,
} from "../../store/canvasStore"

const IconPalette: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-4 h-4"
  >
    <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
    <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
    <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
    <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.555C21.965 6.012 17.461 2 12 2z" />
  </svg>
)

const convolution = (
  pixels: Uint8ClampedArray,
  width: number,
  height: number,
  kernel: number[],
  kernelSize: number,
): Uint8ClampedArray => {
  const output = new Uint8ClampedArray(pixels.length)
  const half = Math.floor(kernelSize / 2)

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let r = 0,
        g = 0,
        b = 0
      for (let ky = 0; ky < kernelSize; ky++) {
        for (let kx = 0; kx < kernelSize; kx++) {
          const px = Math.min(Math.max(x + kx - half, 0), width - 1)
          const py = Math.min(Math.max(y + ky - half, 0), height - 1)
          const idx = (py * width + px) * 4
          const k = kernel[ky * kernelSize + kx]
          r += pixels[idx] * k
          g += pixels[idx + 1] * k
          b += pixels[idx + 2] * k
        }
      }
      const outIdx = (y * width + x) * 4
      output[outIdx] = Math.min(255, Math.max(0, r))
      output[outIdx + 1] = Math.min(255, Math.max(0, g))
      output[outIdx + 2] = Math.min(255, Math.max(0, b))
      output[outIdx + 3] = pixels[outIdx + 3]
    }
  }
  return output
}

const applyInvert = (imageData: ImageData): ImageData => {
  const d = imageData.data
  for (let i = 0; i < d.length; i += 4) {
    d[i] = 255 - d[i]
    d[i + 1] = 255 - d[i + 1]
    d[i + 2] = 255 - d[i + 2]
  }
  return imageData
}

const applyPosterize = (imageData: ImageData, levels: number): ImageData => {
  const step = 255 / (levels - 1)
  const d = imageData.data
  for (let i = 0; i < d.length; i += 4) {
    d[i] = Math.round(d[i] / step) * step
    d[i + 1] = Math.round(d[i + 1] / step) * step
    d[i + 2] = Math.round(d[i + 2] / step) * step
  }
  return imageData
}

const applyThreshold = (imageData: ImageData, level: number): ImageData => {
  const d = imageData.data
  for (let i = 0; i < d.length; i += 4) {
    const v = (d[i] + d[i + 1] + d[i + 2]) / 3 < level ? 0 : 255
    d[i] = v
    d[i + 1] = v
    d[i + 2] = v
  }
  return imageData
}

const applyVignette = (canvas: HTMLCanvasElement, amount: number): void => {
  const w = canvas.width
  const h = canvas.height
  const cx = w / 2
  const cy = h / 2
  const outerR = Math.sqrt(cx * cx + cy * cy)
  const innerR = outerR * (1 - amount / 100)

  const ctx = canvas.getContext("2d")
  if (!ctx) return

  const gradient = ctx.createRadialGradient(cx, cy, innerR, cx, cy, outerR)
  gradient.addColorStop(0, "rgba(0,0,0,0)")
  gradient.addColorStop(1, "rgba(0,0,0,0.85)")
  ctx.save()
  ctx.globalCompositeOperation = "source-over"
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, w, h)
  ctx.restore()
}

export const FilterPanel: FunctionComponent = () => {
  const cssFilters: Filter[] = ["none", "grayscale", "sepia", "vintage"]
  const pixelFilters = ["invert", "sharpen", "vignette", "posterize", "threshold"]

  const applyFilter = useCallback((filter: Filter | string) => {
    const canvas = getActiveLayerCanvas()
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    saveCanvasState()
    if (cssFilters.includes(filter as Filter)) {
      setCurrentFilter(filter as Filter)
    } else {
      setCurrentFilter("none")
    }

    if (filter === "invert") {
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      ctx.putImageData(applyInvert(imgData), 0, 0)
      compositeLayers()
    } else if (filter === "sharpen") {
      const amount = sharpenAmount.value
      const k = -amount / 2
      const kernel = [k, k, k, k, 1 - 4 * k, k, k, k, k]
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      const sharpened = convolution(imgData.data, canvas.width, canvas.height, kernel, 3)
      imgData.data.set(sharpened)
      ctx.putImageData(imgData, 0, 0)
      compositeLayers()
    } else if (filter === "vignette") {
      applyVignette(canvas, vignetteAmount.value)
      compositeLayers()
    } else if (filter === "posterize") {
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      ctx.putImageData(applyPosterize(imgData, posterizeLevels.value), 0, 0)
      compositeLayers()
    } else if (filter === "threshold") {
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      ctx.putImageData(applyThreshold(imgData, thresholdLevel.value), 0, 0)
      compositeLayers()
    } else {
      let filterString = "none"
      switch (filter) {
        case "grayscale":
          filterString = "grayscale(100%)"
          break
        case "sepia":
          filterString = "sepia(100%)"
          break
        case "vintage":
          filterString = "sepia(50%) hue-rotate(-30deg) saturate(140%)"
          break
      }

      const tempCanvas = document.createElement("canvas")
      tempCanvas.width = canvas.width
      tempCanvas.height = canvas.height
      const tempCtx = tempCanvas.getContext("2d")!
      tempCtx.filter = filterString
      tempCtx.drawImage(canvas, 0, 0)

      ctx.filter = "none"
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(tempCanvas, 0, 0)
      compositeLayers()
    }
  }, [])

  return (
    <div className="premium-card overflow-hidden">
      <div className="panel-header">
        <div className="flex items-center gap-2">
          <IconPalette />
          <h3 className="wimp-section-title">Filters</h3>
        </div>
        <p className="wimp-muted mt-0.5">Color effects and pixel filters</p>
      </div>
      <div className="space-y-4 p-4">
        <div>
          <p className="wimp-field-label mb-2">Presets</p>
          <div className="grid grid-cols-2 gap-2">
            {cssFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => applyFilter(filter)}
                className={`min-h-8 rounded-[8px] border px-2.5 py-2 text-xs font-medium transition-colors ${
                  currentFilter.value === filter
                    ? "border-[var(--wimp-accent-border)] bg-[var(--wimp-accent-soft)] text-[var(--wimp-accent)]"
                    : "border-[var(--wimp-border-strong)] bg-[var(--wimp-surface-2)] text-[var(--wimp-text-2)] hover:bg-[var(--wimp-surface-3)] hover:text-[var(--wimp-text)]"
                }`}
                aria-pressed={currentFilter.value === filter}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="wimp-field-label mb-2">Pixel effects</p>
          <div className="grid grid-cols-2 gap-2">
            {pixelFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => applyFilter(filter)}
                className="min-h-8 rounded-[8px] border border-[var(--wimp-border-strong)] bg-[var(--wimp-surface-2)] px-2.5 py-2 text-xs font-medium text-[var(--wimp-text-2)] transition-colors hover:bg-[var(--wimp-surface-3)] hover:text-[var(--wimp-text)]"
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="wimp-field-label">Sharpen</label>
              <span className="badge">{sharpenAmount.value}</span>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              value={sharpenAmount.value}
              onChange={(e) => setSharpenAmount(parseInt(e.currentTarget.value))}
              className="input-slider w-full"
              aria-label="Sharpen amount"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="wimp-field-label">Vignette</label>
              <span className="badge">{vignetteAmount.value}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={vignetteAmount.value}
              onChange={(e) => setVignetteAmount(parseInt(e.currentTarget.value))}
              className="input-slider w-full"
              aria-label="Vignette amount"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="wimp-field-label">Posterize</label>
              <span className="badge">{posterizeLevels.value}</span>
            </div>
            <input
              type="range"
              min="2"
              max="64"
              value={posterizeLevels.value}
              onChange={(e) => setPosterizeLevels(parseInt(e.currentTarget.value))}
              className="input-slider w-full"
              aria-label="Posterize levels"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="wimp-field-label">Threshold</label>
              <span className="badge">{thresholdLevel.value}</span>
            </div>
            <input
              type="range"
              min="0"
              max="255"
              value={thresholdLevel.value}
              onChange={(e) => setThresholdLevel(parseInt(e.currentTarget.value))}
              className="input-slider w-full"
              aria-label="Threshold level"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
