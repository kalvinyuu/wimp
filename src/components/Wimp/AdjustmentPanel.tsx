import { useCallback, useRef } from "preact/hooks"
import { useComputed, useSignal } from "@preact/signals"
import type { FunctionComponent } from "preact"
import {
  saveCanvasState,
  brightness,
  contrast,
  saturation,
  hue,
  setBrightness,
  setContrast,
  setSaturation,
  setHue,
  getActiveLayerCanvas,
  compositeLayers,
} from "../../store/canvasStore"
import { debounce } from "../../utils/debounce"

const IconSun: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-4 h-4"
  >
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" />
    <line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" />
    <line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
)

const IconCheck: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-3.5 h-3.5"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
)

const IconX: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-3.5 h-3.5"
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
)

export const AdjustmentPanel: FunctionComponent = () => {
  const previewMode = useSignal(false)
  const originalImageRef = useRef<ImageData | null>(null)

  const startPreview = useCallback(() => {
    if (previewMode.value) return
    const canvas = getActiveLayerCanvas()
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    originalImageRef.current = ctx.getImageData(0, 0, canvas.width, canvas.height)
    previewMode.value = true
  }, [previewMode])

  const applyPreview = useComputed(() =>
    debounce((b: number, c: number, s: number, h: number) => {
      const canvas = getActiveLayerCanvas()
      if (!canvas || !originalImageRef.current) return
      const ctx = canvas.getContext("2d")
      if (!ctx) return

      const tempCanvas = document.createElement("canvas")
      tempCanvas.width = canvas.width
      tempCanvas.height = canvas.height
      const tempCtx = tempCanvas.getContext("2d")
      if (!tempCtx) return

      tempCtx.putImageData(originalImageRef.current, 0, 0)
      ctx.filter = `brightness(${b}%) contrast(${c}%) saturate(${s}%) hue-rotate(${h}deg)`
      ctx.drawImage(tempCanvas, 0, 0)
      ctx.filter = "none"
      compositeLayers()
    }, 30),
  )

  const applyAdjustments = useCallback(() => {
    const canvas = getActiveLayerCanvas()
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const b = brightness.value
    const c = contrast.value
    const s = saturation.value
    const h = hue.value

    ctx.filter = `brightness(${b}%) contrast(${c}%) saturate(${s}%) hue-rotate(${h}deg)`
    const tempCanvas = document.createElement("canvas")
    tempCanvas.width = canvas.width
    tempCanvas.height = canvas.height
    const tempCtx = tempCanvas.getContext("2d")!
    tempCtx.filter = ctx.filter
    tempCtx.drawImage(canvas, 0, 0)

    ctx.filter = "none"
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(tempCanvas, 0, 0)
    saveCanvasState()
    compositeLayers()

    originalImageRef.current = null
    previewMode.value = false

    setBrightness(100)
    setContrast(100)
    setSaturation(100)
    setHue(0)
  }, [])

  const cancelPreview = useCallback(() => {
    const canvas = getActiveLayerCanvas()
    if (originalImageRef.current && canvas) {
      const ctx = canvas.getContext("2d")
      if (ctx) {
        ctx.putImageData(originalImageRef.current, 0, 0)
        compositeLayers()
      }
    }
    originalImageRef.current = null
    previewMode.value = false
    setBrightness(100)
    setContrast(100)
    setSaturation(100)
    setHue(0)
  }, [])

  const allValues = () => [brightness.value, contrast.value, saturation.value, hue.value] as const

  return (
    <div className="premium-card overflow-hidden">
      <div className="panel-header">
        <div className="flex items-center gap-2">
          <IconSun />
          <h3 className="wimp-section-title">Adjustments</h3>
        </div>
        <p className="wimp-muted mt-0.5">Light, color and tone</p>
      </div>

      <div className="space-y-4 p-4">
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="wimp-field-label" htmlFor="brightness-slider">
                Brightness
              </label>
              <span className="badge">{brightness.value}%</span>
            </div>
            <input
              id="brightness-slider"
              type="range"
              min="0"
              max="200"
              value={brightness.value}
              onMouseDown={startPreview}
              onChange={(e) => {
                const [b, c, s, h] = allValues()
                const val = parseInt(e.currentTarget.value)
                setBrightness(val)
                if (!previewMode.value) startPreview()
                applyPreview.value(val, c, s, h)
              }}
              className="input-slider w-full"
              aria-label="Brightness level"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="wimp-field-label" htmlFor="contrast-slider">
                Contrast
              </label>
              <span className="badge">{contrast.value}%</span>
            </div>
            <input
              id="contrast-slider"
              type="range"
              min="0"
              max="200"
              value={contrast.value}
              onMouseDown={startPreview}
              onChange={(e) => {
                const [b, c, s, h] = allValues()
                const val = parseInt(e.currentTarget.value)
                setContrast(val)
                if (!previewMode.value) startPreview()
                applyPreview.value(b, val, s, h)
              }}
              className="input-slider w-full"
              aria-label="Contrast level"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="wimp-field-label" htmlFor="saturation-slider">
                Saturation
              </label>
              <span className="badge">{saturation.value}%</span>
            </div>
            <input
              id="saturation-slider"
              type="range"
              min="0"
              max="200"
              value={saturation.value}
              onMouseDown={startPreview}
              onChange={(e) => {
                const [b, c, s, h] = allValues()
                const val = parseInt(e.currentTarget.value)
                setSaturation(val)
                if (!previewMode.value) startPreview()
                applyPreview.value(b, c, val, h)
              }}
              className="input-slider w-full"
              aria-label="Saturation level"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="wimp-field-label" htmlFor="hue-slider">
                Hue shift
              </label>
              <span className="badge">{hue.value}°</span>
            </div>
            <input
              id="hue-slider"
              type="range"
              min="-180"
              max="180"
              value={hue.value}
              onMouseDown={startPreview}
              onChange={(e) => {
                const [b, c, s, h] = allValues()
                const val = parseInt(e.currentTarget.value)
                setHue(val)
                if (!previewMode.value) startPreview()
                applyPreview.value(b, c, s, val)
              }}
              className="input-slider w-full"
              aria-label="Hue shift"
            />
          </div>
        </div>

        <div className="flex gap-2 pt-1">
          <button
            type="button"
            onClick={applyAdjustments}
            disabled={!previewMode.value}
            className="btn-premium btn-premium-primary flex-1"
          >
            <IconCheck />
            Apply
          </button>
          {previewMode.value && (
            <button
              type="button"
              onClick={cancelPreview}
              className="btn-premium btn-premium-secondary"
            >
              <IconX />
              Cancel
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
