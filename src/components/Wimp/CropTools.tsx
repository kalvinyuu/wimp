import { useCallback } from "preact/hooks"
import { useSignal } from "@preact/signals"
import type { FunctionComponent, JSX } from "preact"
import type { Point, ResizeHandle } from "../../types/wimp"
import {
  flipAspectRatio,
  getCropRect,
  getResizeHandle,
  isInsideCropArea,
  getCanvasCoordinates,
} from "../../utils/image-utils"
import { CanvasOverlay } from "../CanvasOverlay"
import {
  canvasRef,
  saveCanvasState,
  cropMode,
  cropGuide,
  cropStart,
  cropEnd,
  cropState,
  activeHandle,
  dragOffset,
  aspectRatios,
  customRatioX,
  customRatioY,
  setCropMode,
  setCropGuide,
  setCropStart,
  setCropEnd,
  setCropState,
  setActiveHandle,
  setDragOffset,
  setAspectRatio,
  setCustomRatioX,
  setCustomRatioY,
  resetCrop,
  layers,
  compositeLayers,
  saveStructureState,
} from "../../store/canvasStore"

const IconCrop: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-4 h-4"
  >
    <path d="M6.13 1L6 16a2 2 0 0 0 2 2h15" />
    <path d="M1 6.13L16 6a2 2 0 0 1 2 2v15" />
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

export const CropTools: FunctionComponent = () => {
  const lastTouchTime = useSignal<{ [key: string]: number }>({})

  const handleCropButtonClick = useCallback((ratio: string) => {
    setCropMode(true)
    setCropGuide(ratio)
    setCropStart(null)
    setCropEnd(null)
    setCropState("inactive")
    setDragOffset(null)
    setActiveHandle(null)
  }, [])

  const handleCropButtonDoubleClick = useCallback(
    (ratio: string) => {
      const flipped = flipAspectRatio(ratio)
      setAspectRatio(ratio, flipped)
      handleCropButtonClick(flipped)
    },
    [handleCropButtonClick],
  )

  const handleCropButtonTouchEnd = useCallback(
    (ratio: string, e: JSX.TargetedTouchEvent<HTMLButtonElement>) => {
      e.preventDefault()
      const now = Date.now()
      const last = lastTouchTime.value[ratio] || 0
      if (now - last < 300) {
        const flipped = flipAspectRatio(aspectRatios.value[ratio] || ratio)
        setAspectRatio(ratio, flipped)
        handleCropButtonClick(flipped)
      } else {
        handleCropButtonClick(aspectRatios.value[ratio] || ratio)
      }
      lastTouchTime.value = { ...lastTouchTime.value, [ratio]: now }
    },
    [lastTouchTime, handleCropButtonClick],
  )

  const cancelCrop = useCallback(() => {
    resetCrop()
  }, [])

  const applyCrop = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas || !cropStart.value || !cropEnd.value) return
    const rect = getCropRect(cropStart.value, cropEnd.value)
    if (!rect || rect.width <= 0 || rect.height <= 0) return

    saveStructureState()

    const allLayers = layers.value
    for (const layer of allLayers) {
      const srcCanvas = layer.canvas
      const tempCanvas = document.createElement("canvas")
      tempCanvas.width = rect.width
      tempCanvas.height = rect.height
      const tempCtx = tempCanvas.getContext("2d")
      if (!tempCtx) continue

      const data = srcCanvas.getContext("2d")?.getImageData(rect.x, rect.y, rect.width, rect.height)
      if (data) {
        tempCtx.putImageData(data, 0, 0)
        srcCanvas.width = rect.width
        srcCanvas.height = rect.height
        const srcCtx = srcCanvas.getContext("2d")
        if (srcCtx) {
          srcCtx.drawImage(tempCanvas, 0, 0)
        }
      }
    }

    compositeLayers()
    saveCanvasState()
    cancelCrop()
  }, [cancelCrop])

  const handleOverlayStart = (
    e: JSX.TargetedMouseEvent<HTMLDivElement> | JSX.TargetedTouchEvent<HTMLDivElement>,
  ) => {
    e.stopPropagation()
    const canvas = canvasRef.current
    if (!canvas) return
    const { x, y } = getCanvasCoordinates(e as any, canvas)
    const state = cropState.value
    if (state === "inactive" || state === "creating") {
      setCropStart({ x, y })
      setCropEnd({ x, y })
      setCropState("creating")
    } else if (state === "set") {
      const rect = getCropRect(cropStart.value, cropEnd.value)
      const handle = getResizeHandle(x, y, rect)
      if (handle) {
        setActiveHandle(handle)
        setCropState("resizing")
      } else if (isInsideCropArea(x, y, rect)) {
        setDragOffset({ x: x - rect!.x, y: y - rect!.y })
        setCropState("moving")
      } else {
        setCropStart({ x, y })
        setCropEnd({ x, y })
        setCropState("creating")
      }
    }
  }

  const handleOverlayMove = (
    e: JSX.TargetedMouseEvent<HTMLDivElement> | JSX.TargetedTouchEvent<HTMLDivElement>,
  ) => {
    const canvas = canvasRef.current
    if (!canvas || !cropStart.value) return
    const { x, y } = getCanvasCoordinates(e as any, canvas)
    const state = cropState.value

    if (state === "creating") {
      let endX = x,
        endY = y
      const guide = cropGuide.value
      if (guide) {
        const [rW, rH] = guide.split(":").map(Number)
        const target = rW / rH
        const width = Math.abs(x - cropStart.value.x)
        const height = Math.abs(y - cropStart.value.y)
        if (width / height > target) {
          endY = cropStart.value.y + (y > cropStart.value.y ? width / target : -width / target)
        } else {
          endX = cropStart.value.x + (x > cropStart.value.x ? height * target : -height * target)
        }
        const bounded = {
          x: Math.max(0, Math.min(endX, canvas.width)),
          y: Math.max(0, Math.min(endY, canvas.height)),
        }
        endX = bounded.x
        endY = bounded.y
      }
      setCropEnd({ x: endX, y: endY })
    } else if (state === "moving" && dragOffset.value && cropEnd.value) {
      const rect = getCropRect(cropStart.value, cropEnd.value)!
      const newX = Math.max(0, Math.min(x - dragOffset.value.x, canvas.width - rect.width))
      const newY = Math.max(0, Math.min(y - dragOffset.value.y, canvas.height - rect.height))
      setCropStart({ x: newX, y: newY })
      setCropEnd({ x: newX + rect.width, y: newY + rect.height })
    } else if (state === "resizing" && activeHandle.value && cropEnd.value) {
      let ns = { ...cropStart.value },
        ne = { ...cropEnd.value }
      const handle = activeHandle.value
      if (handle.includes("e")) ne.x = x
      if (handle.includes("w")) ns.x = x
      if (handle.includes("s")) ne.y = y
      if (handle.includes("n")) ns.y = y

      const guide = cropGuide.value
      if (guide) {
        const [rW, rH] = guide.split(":").map(Number)
        const target = rW / rH
        const w = ne.x - ns.x,
          h = ne.y - ns.y
        if (handle === "nw" || handle === "se") {
          if (Math.abs(w) / Math.abs(h) > target) ne.x = ns.x + h * target
          else ne.y = ns.y + w / target
        }
      }
      setCropStart({
        x: Math.max(0, Math.min(ns.x, canvas.width)),
        y: Math.max(0, Math.min(ns.y, canvas.height)),
      })
      setCropEnd({
        x: Math.max(0, Math.min(ne.x, canvas.width)),
        y: Math.max(0, Math.min(ne.y, canvas.height)),
      })
    }
  }

  const handleOverlayEnd = () => {
    if (["creating", "moving", "resizing"].includes(cropState.value)) setCropState("set")
    setActiveHandle(null)
    setDragOffset(null)
  }

  const renderOverlay = () => {
    if (!cropMode.value) return null

    const rect =
      cropStart.value && cropEnd.value ? getCropRect(cropStart.value, cropEnd.value) : null
    const hasValidRect = rect && rect.width > 0 && rect.height > 0

    return (
      <CanvasOverlay>
        <div
          className="absolute inset-0 cursor-crosshair overflow-hidden pointer-events-auto"
          style={{ touchAction: "none" }}
          onMouseDown={handleOverlayStart}
          onMouseMove={handleOverlayMove}
          onMouseUp={handleOverlayEnd}
          onMouseLeave={handleOverlayEnd}
          onTouchStart={handleOverlayStart}
          onTouchMove={handleOverlayMove}
          onTouchEnd={handleOverlayEnd}
        >
          <div className="relative w-full h-full pointer-events-none">
            {hasValidRect && (
              <>
                <div
                  className="absolute bg-black/50"
                  style={{ left: 0, top: 0, width: "100%", height: rect.y }}
                />
                <div
                  className="absolute bg-black/50"
                  style={{ left: 0, top: rect.y + rect.height, width: "100%", height: "100%" }}
                />
                <div
                  className="absolute bg-black/50"
                  style={{ left: 0, top: rect.y, width: rect.x, height: rect.height }}
                />
                <div
                  className="absolute bg-black/50"
                  style={{
                    left: rect.x + rect.width,
                    top: rect.y,
                    width: "100%",
                    height: rect.height,
                  }}
                />

                <div
                  className="absolute border border-dashed border-[var(--wimp-accent)] pointer-events-auto"
                  style={{ left: rect.x, top: rect.y, width: rect.width, height: rect.height }}
                >
                  <div className="absolute -left-1.5 -top-1.5 h-3 w-3 border border-[var(--wimp-bg)] bg-[var(--wimp-accent)]" />
                  <div className="absolute -right-1.5 -top-1.5 h-3 w-3 border border-[var(--wimp-bg)] bg-[var(--wimp-accent)]" />
                  <div className="absolute -left-1.5 -bottom-1.5 h-3 w-3 border border-[var(--wimp-bg)] bg-[var(--wimp-accent)]" />
                  <div className="absolute -right-1.5 -bottom-1.5 h-3 w-3 border border-[var(--wimp-bg)] bg-[var(--wimp-accent)]" />
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-[4px] border border-[var(--wimp-border)] bg-[var(--wimp-surface)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--wimp-text)]">
                    {Math.round(rect.width)} × {Math.round(rect.height)}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </CanvasOverlay>
    )
  }

  const cropOn = cropMode.value

  return (
    <div className="premium-card overflow-hidden">
      <div className="panel-header">
        <div className="flex items-center gap-2">
          <IconCrop />
          <h3 className="wimp-section-title">Crop</h3>
        </div>
        <p className="wimp-muted mt-0.5">Drag on the canvas to select an area</p>
      </div>
      <div className="space-y-4 p-4">
        <button
          type="button"
          className={`btn-premium w-full ${cropOn ? "btn-premium-destructive" : "btn-premium-secondary"}`}
          onClick={() => {
            if (!cropOn) {
              setCropMode(true)
            } else {
              cancelCrop()
            }
          }}
          aria-pressed={cropOn}
        >
          {cropOn ? (
            <>
              <IconX />
              Cancel crop
            </>
          ) : (
            <>
              <IconCrop />
              Start crop
            </>
          )}
        </button>

        {cropOn && cropState.value === "set" && (
          <button
            type="button"
            className="btn-premium btn-premium-primary w-full"
            onClick={applyCrop}
          >
            <IconCheck />
            Apply crop
          </button>
        )}

        <div className="space-y-2">
          <p className="wimp-field-label">Aspect ratio</p>
          <div className="grid grid-cols-3 gap-2">
            {["1:1", "4:3", "16:9", "9:16", "3:2", "2:3", "4:5", "5:4", "free"].map((ratio) => {
              const active =
                cropGuide.value === (aspectRatios.value[ratio] || ratio) ||
                (ratio === "free" && !cropGuide.value)
              return (
                <button
                  key={ratio}
                  type="button"
                  className={`min-h-8 rounded-[8px] border px-1 py-1.5 text-[11px] font-medium transition-colors ${
                    active
                      ? "border-[var(--wimp-accent-border)] bg-[var(--wimp-accent-soft)] text-[var(--wimp-accent)]"
                      : "border-[var(--wimp-border-strong)] bg-[var(--wimp-surface-2)] text-[var(--wimp-text-2)] hover:bg-[var(--wimp-surface-3)] hover:text-[var(--wimp-text)]"
                  }`}
                  onClick={() => handleCropButtonClick(aspectRatios.value[ratio] || ratio)}
                  onDblClick={() => ratio !== "free" && handleCropButtonDoubleClick(ratio)}
                  onTouchEnd={(e) => ratio !== "free" && handleCropButtonTouchEnd(ratio, e)}
                  aria-pressed={active}
                >
                  {ratio === "free" ? "Free" : ratio}
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="wimp-field-label">Custom</span>
          <input
            type="text"
            value={customRatioX.value}
            onChange={(e) => setCustomRatioX(e.currentTarget.value)}
            className="input-premium !w-12 text-center"
            placeholder="16"
            aria-label="Custom aspect ratio width"
          />
          <span className="text-[var(--wimp-text-3)]">:</span>
          <input
            type="text"
            value={customRatioY.value}
            onChange={(e) => setCustomRatioY(e.currentTarget.value)}
            className="input-premium !w-12 text-center"
            placeholder="9"
            aria-label="Custom aspect ratio height"
          />
          <button
            type="button"
            className="btn-premium btn-premium-secondary ml-auto"
            onClick={() => handleCropButtonClick(`${customRatioX.value}:${customRatioY.value}`)}
          >
            Set
          </button>
        </div>

        {cropStart.value && cropEnd.value && (
          <div className="flex items-center justify-center gap-1.5 rounded-[8px] border border-[var(--wimp-border)] bg-[var(--wimp-bg)] p-2.5 font-mono text-xs text-[var(--wimp-text-2)]">
            <span>{Math.round(Math.abs(cropEnd.value.x - cropStart.value.x))}</span>
            <span className="text-[var(--wimp-text-3)]">×</span>
            <span>{Math.round(Math.abs(cropEnd.value.y - cropStart.value.y))}</span>
          </div>
        )}
      </div>
      {cropOn && renderOverlay()}
    </div>
  )
}
