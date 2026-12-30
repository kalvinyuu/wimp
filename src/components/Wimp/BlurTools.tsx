import { useCallback, useRef } from "preact/hooks"
import { useSignal } from "@preact/signals"
import type { FunctionComponent, JSX } from "preact"
import { getCanvasCoordinates, applySecureBlur } from "../../utils/image-utils"
import { CanvasOverlay } from "../CanvasOverlay"
import {
  canvasRef,
  saveCanvasState,
  currentTool,
  setCurrentTool,
  blurRadius,
  blurMode,
  setBlurRadius,
  setBlurMode,
  getActiveLayerCanvas,
  compositeLayers,
} from "../../store/canvasStore"

const IconDroplet: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-4 h-4"
  >
    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
  </svg>
)

const IconAlertTriangle: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-3 h-3"
  >
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
)

export const BlurTools: FunctionComponent = () => {
  const isDrawing = useSignal(false)
  const maskCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const indicatorCanvasRef = useRef<HTMLCanvasElement | null>(null)

  const active = currentTool.value === "blur"

  const applyBlurEffect = useCallback(() => {
    const canvas = getActiveLayerCanvas()
    if (!canvas) return

    const maskCanvas = maskCanvasRef.current || document.createElement("canvas")
    if (!maskCanvasRef.current) {
      maskCanvas.width = canvas.width
      maskCanvas.height = canvas.height
      maskCanvasRef.current = maskCanvas
    }

    const ctx = canvas.getContext("2d")
    const maskCtx = maskCanvas.getContext("2d")
    if (!ctx || !maskCtx) return

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
    const maskData = maskCtx.getImageData(0, 0, maskCanvas.width, maskCanvas.height)

    const blurred = applySecureBlur(imageData, maskData, blurRadius.value, blurMode.value)
    ctx.putImageData(blurred, 0, 0)
    saveCanvasState()
    compositeLayers()
    maskCtx.clearRect(0, 0, maskCanvas.width, maskCanvas.height)
    const indicator = indicatorCanvasRef.current?.getContext("2d")
    if (indicator) {
      indicator.clearRect(
        0,
        0,
        indicatorCanvasRef.current!.width,
        indicatorCanvasRef.current!.height,
      )
    }
    setCurrentTool("pencil")
  }, [])

  const handleStart = (
    e: JSX.TargetedMouseEvent<HTMLDivElement> | JSX.TargetedTouchEvent<HTMLDivElement>,
  ) => {
    e.stopPropagation()
    const canvas = getActiveLayerCanvas()
    const view = canvasRef.current
    if (!canvas || !view) return
    const { x, y } = getCanvasCoordinates(e as any, view)
    isDrawing.value = true

    const maskCanvas = maskCanvasRef.current || document.createElement("canvas")
    if (!maskCanvasRef.current) {
      maskCanvas.width = canvas.width
      maskCanvas.height = canvas.height
      maskCanvasRef.current = maskCanvas
    }

    const mCtx = maskCanvas.getContext("2d")
    if (mCtx) {
      mCtx.strokeStyle = "black"
      mCtx.lineWidth = blurRadius.value * 2
      mCtx.lineCap = "round"
      mCtx.lineJoin = "round"
      mCtx.beginPath()
      mCtx.moveTo(x, y)
    }
  }

  const handleMove = (
    e: JSX.TargetedMouseEvent<HTMLDivElement> | JSX.TargetedTouchEvent<HTMLDivElement>,
  ) => {
    if (!isDrawing.value) return
    const canvas = getActiveLayerCanvas()
    const view = canvasRef.current
    if (!canvas || !view) return
    const { x, y } = getCanvasCoordinates(e as any, view)

    const mCtx = maskCanvasRef.current?.getContext("2d")
    if (mCtx) {
      mCtx.lineTo(x, y)
      mCtx.stroke()

      const indicator = indicatorCanvasRef.current
      const iCtx = indicator?.getContext("2d")
      if (iCtx && indicator) {
        iCtx.save()
        iCtx.strokeStyle = "rgba(255,255,255,0.35)"
        iCtx.lineWidth = blurRadius.value * 2
        iCtx.lineCap = "round"
        iCtx.lineJoin = "round"
        iCtx.beginPath()
        iCtx.moveTo(x - 1, y - 1)
        iCtx.lineTo(x, y)
        iCtx.stroke()
        iCtx.restore()
      }
    }
  }

  const handleEnd = () => {
    isDrawing.value = false
  }

  const setIndicatorRef = (node: HTMLCanvasElement | null) => {
    indicatorCanvasRef.current = node
    const canvas = getActiveLayerCanvas()
    if (node && canvas) {
      node.width = canvas.width
      node.height = canvas.height
    }
  }

  const renderOverlay = () => {
    if (!active) return null
    return (
      <CanvasOverlay>
        <div
          className="absolute inset-0 cursor-crosshair pointer-events-auto"
          style={{ touchAction: "none" }}
          onMouseDown={handleStart}
          onMouseMove={handleMove}
          onMouseUp={handleEnd}
          onMouseLeave={handleEnd}
          onTouchStart={handleStart}
          onTouchMove={handleMove}
          onTouchEnd={handleEnd}
        />
        <canvas
          ref={setIndicatorRef}
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
        />
      </CanvasOverlay>
    )
  }

  return (
    <div className="premium-card overflow-hidden">
      <div className="panel-header flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <IconDroplet />
            <h3 className="wimp-section-title">Secure blur</h3>
          </div>
          <p className="wimp-muted mt-0.5">Paint an area to blur or keep clear</p>
        </div>
        <button
          type="button"
          onClick={() => setCurrentTool(active ? "pencil" : "blur")}
          className={`btn-premium ${active ? "btn-premium-destructive" : "btn-premium-secondary"}`}
          aria-pressed={active}
        >
          {active ? "Stop" : "Start"}
        </button>
      </div>

      <div className="space-y-4 p-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="wimp-field-label" htmlFor="blur-radius">
              Radius
            </label>
            <span className="badge">{blurRadius.value}px</span>
          </div>
          <input
            id="blur-radius"
            type="range"
            min="1"
            max="300"
            value={blurRadius.value}
            onChange={(e) => setBlurRadius(parseInt(e.currentTarget.value))}
            className="input-slider w-full"
            aria-label="Blur radius"
          />
        </div>

        <div className="space-y-2">
          <p className="wimp-field-label">Area</p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setBlurMode("marked")}
              className={`min-h-8 rounded-[8px] border px-2 py-2 text-xs font-medium transition-colors ${
                blurMode.value === "marked"
                  ? "border-[var(--wimp-accent-border)] bg-[var(--wimp-accent-soft)] text-[var(--wimp-accent)]"
                  : "border-[var(--wimp-border-strong)] bg-[var(--wimp-surface-2)] text-[var(--wimp-text-2)] hover:bg-[var(--wimp-surface-3)] hover:text-[var(--wimp-text)]"
              }`}
              aria-pressed={blurMode.value === "marked"}
            >
              Blur marked
            </button>
            <button
              type="button"
              onClick={() => setBlurMode("unmarked")}
              className={`min-h-8 rounded-[8px] border px-2 py-2 text-xs font-medium transition-colors ${
                blurMode.value === "unmarked"
                  ? "border-[var(--wimp-accent-border)] bg-[var(--wimp-accent-soft)] text-[var(--wimp-accent)]"
                  : "border-[var(--wimp-border-strong)] bg-[var(--wimp-surface-2)] text-[var(--wimp-text-2)] hover:bg-[var(--wimp-surface-3)] hover:text-[var(--wimp-text)]"
              }`}
              aria-pressed={blurMode.value === "unmarked"}
            >
              Blur the rest
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={applyBlurEffect}
          className="btn-premium btn-premium-primary w-full"
        >
          Apply secure blur
        </button>
        <p className="flex items-center justify-center gap-1.5 text-[11px] font-medium text-[var(--wimp-text-3)]">
          <IconAlertTriangle />
          Irreversible once applied
        </p>
      </div>
      {active && renderOverlay()}
    </div>
  )
}
