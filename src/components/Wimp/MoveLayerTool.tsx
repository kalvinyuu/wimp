import { useSignal } from "@preact/signals"
import type { FunctionComponent, JSX } from "preact"
import type { Point } from "../../types/wimp"
import { getCanvasCoordinates, getCropRect } from "../../utils/image-utils"
import { CanvasOverlay } from "../CanvasOverlay"
import {
  canvasRef,
  layers,
  activeLayerIndex,
  moveMode,
  setLayerOffset,
  saveStructureState,
} from "../../store/canvasStore"

export const MoveLayerTool: FunctionComponent = () => {
  const isDragging = useSignal(false)
  const dragStart = useSignal<Point | null>(null)
  const origOffset = useSignal<Point | null>(null)

  const active = moveMode.value
  const activeIdx = activeLayerIndex.value
  const activeLayer = layers.value[activeIdx]

  if (!active || !activeLayer) return null

  const canvasW = activeLayer.canvas.width
  const canvasH = activeLayer.canvas.height
  const ox = activeLayer.offsetX
  const oy = activeLayer.offsetY

  const handleStart = (
    e: JSX.TargetedMouseEvent<HTMLDivElement> | JSX.TargetedTouchEvent<HTMLDivElement>,
  ) => {
    e.stopPropagation()
    const canvas = canvasRef.current
    if (!canvas) return
    const { x, y } = getCanvasCoordinates(e as any, canvas)

    isDragging.value = true
    dragStart.value = { x, y }
    origOffset.value = { x: ox, y: oy }
  }

  const handleMove = (
    e: JSX.TargetedMouseEvent<HTMLDivElement> | JSX.TargetedTouchEvent<HTMLDivElement>,
  ) => {
    if (!isDragging.value || !dragStart.value || !origOffset.value) return
    const canvas = canvasRef.current
    if (!canvas) return
    const { x, y } = getCanvasCoordinates(e as any, canvas)

    const dx = x - dragStart.value.x
    const dy = y - dragStart.value.y

    setLayerOffset(activeIdx, origOffset.value.x + dx, origOffset.value.y + dy)
  }

  const handleEnd = () => {
    if (isDragging.value) {
      saveStructureState()
    }
    isDragging.value = false
    dragStart.value = null
    origOffset.value = null
  }

  const rect = getCropRect({ x: ox, y: oy }, { x: ox + canvasW, y: oy + canvasH })

  return (
    <CanvasOverlay>
      <div
        className="absolute inset-0 pointer-events-auto"
        style={{ touchAction: "none" }}
        onMouseDown={handleStart}
        onMouseMove={handleMove}
        onMouseUp={handleEnd}
        onMouseLeave={handleEnd}
        onTouchStart={handleStart}
        onTouchMove={handleMove}
        onTouchEnd={handleEnd}
      >
        {rect && (
          <div
            className="absolute border border-dashed border-[var(--wimp-accent)] pointer-events-none"
            style={{
              left: rect.x,
              top: rect.y,
              width: rect.width,
              height: rect.height,
            }}
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-[4px] border border-[var(--wimp-border)] bg-[var(--wimp-surface)] px-1.5 py-0.5 text-[11px] font-medium text-[var(--wimp-text)]">
              {activeLayer.name}
            </div>
            <div className="absolute -left-1.5 -top-1.5 h-3 w-3 rounded-full border border-[var(--wimp-bg)] bg-[var(--wimp-accent)]" />
            <div className="absolute -right-1.5 -top-1.5 h-3 w-3 rounded-full border border-[var(--wimp-bg)] bg-[var(--wimp-accent)]" />
            <div className="absolute -left-1.5 -bottom-1.5 h-3 w-3 rounded-full border border-[var(--wimp-bg)] bg-[var(--wimp-accent)]" />
            <div className="absolute -right-1.5 -bottom-1.5 h-3 w-3 rounded-full border border-[var(--wimp-bg)] bg-[var(--wimp-accent)]" />
          </div>
        )}
      </div>
    </CanvasOverlay>
  )
}
