import { useCallback, useRef } from "preact/hooks"
import { useSignal } from "@preact/signals"
import type { FunctionComponent, JSX } from "preact"
import type { TextObject } from "../../types/wimp"
import { getCanvasCoordinates } from "../../utils/image-utils"
import { v4 as uuidv4 } from "uuid"
import { CanvasOverlay } from "../CanvasOverlay"
import {
  canvasRef,
  saveCanvasState,
  currentTool,
  drawingColor,
  brushSize,
  fontFamily,
  setDrawingColor,
  setBrushSize,
  setFontFamily,
  textObjects,
  selectedTextId,
  isMovingText,
  textDragOffset,
  addTextObject,
  updateTextObject,
  removeTextObject,
  setSelectedTextId,
  setIsMovingText,
  setIsEditingText,
  setTextDragOffset,
  clearTextObjects,
  getActiveLayerCanvas,
  compositeLayers,
  getTextBaker,
} from "../../store/canvasStore"

const IconPencil: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-4 h-4"
  >
    <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
  </svg>
)

const IconType: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-4 h-4"
  >
    <polyline points="4 7 4 4 20 4 20 7" />
    <line x1="9" y1="20" x2="15" y2="20" />
    <line x1="12" y1="4" x2="12" y2="20" />
  </svg>
)

const IconTrash: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-3.5 h-3.5"
  >
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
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

export const DrawingTools: FunctionComponent = () => {
  const isDrawing = useSignal(false)
  const frameRef = useRef<number | null>(null)

  // The visible canvas is the composite; repaint it while the stroke is still
  // moving, once per animation frame instead of once per pointer event.
  const scheduleComposite = useCallback(() => {
    if (frameRef.current !== null) return
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = null
      compositeLayers()
    })
  }, [])

  const flushComposite = useCallback(() => {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current)
      frameRef.current = null
    }
    compositeLayers()
  }, [])

  const tool = currentTool.value
  const active = tool === "pencil" || tool === "eraser" || tool === "text" || tool === "eyedropper"

  const pickColor = useCallback(
    (e: JSX.TargetedMouseEvent<HTMLDivElement> | JSX.TargetedTouchEvent<HTMLDivElement>) => {
      const canvas = canvasRef.current
      if (!canvas) return
      const { x, y } = getCanvasCoordinates(e as any, canvas)
      const ctx = canvas.getContext("2d")
      if (!ctx) return
      const pixel = ctx.getImageData(Math.round(x), Math.round(y), 1, 1).data
      const hex =
        "#" + [pixel[0], pixel[1], pixel[2]].map((v) => v.toString(16).padStart(2, "0")).join("")
      setDrawingColor(hex)
    },
    [],
  )

  const deleteSelectedText = useCallback(() => {
    if (selectedTextId.value) {
      removeTextObject(selectedTextId.value)
      setSelectedTextId(null)
      setIsEditingText(false)
    }
  }, [])

  const bakeText = useCallback(async () => {
    const canvas = getActiveLayerCanvas()
    if (!canvas || textObjects.value.length === 0) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const baker = getTextBaker()

    if (baker) {
      for (const obj of textObjects.value) {
        const rendered = await baker(obj, 1)
        if (!rendered) continue
        ctx.save()
        if (obj.rotation) {
          ctx.translate(obj.x, obj.y)
          ctx.rotate((obj.rotation * Math.PI) / 180)
          ctx.drawImage(rendered, 0, 0)
        } else {
          ctx.drawImage(rendered, obj.x, obj.y)
        }
        ctx.restore()
      }
    } else {
      textObjects.value.forEach((obj) => {
        ctx.save()
        ctx.font = `${obj.fontSize * 2}px ${obj.fontFamily}`
        ctx.fillStyle = obj.color
        ctx.textBaseline = "top"
        ctx.fillText(obj.text, obj.x, obj.y)
        ctx.restore()
      })
    }

    clearTextObjects()
    setSelectedTextId(null)
    setIsEditingText(false)
    saveCanvasState()
    compositeLayers()
  }, [])

  const handleStart = (
    e: JSX.TargetedMouseEvent<HTMLDivElement> | JSX.TargetedTouchEvent<HTMLDivElement>,
  ) => {
    e.stopPropagation()
    if (!active) return
    const canvas = canvasRef.current
    const layerCanvas = getActiveLayerCanvas()
    if (!canvas || !layerCanvas) return
    const { x, y } = getCanvasCoordinates(e as any, canvas)

    if (tool === "eyedropper") {
      pickColor(e)
      return
    }

    if (tool === "text") {
      const found = [...textObjects.value].reverse().find((obj) => {
        const ctx = canvas.getContext("2d")!
        ctx.save()
        ctx.font = `${obj.fontSize * 2}px ${obj.fontFamily}`
        const metrics = ctx.measureText(obj.text)
        const isInside =
          x >= obj.x && x <= obj.x + metrics.width && y >= obj.y && y <= obj.y + obj.fontSize * 2
        ctx.restore()
        return isInside
      })

      if (found) {
        setSelectedTextId(found.id)
        setIsMovingText(true)
        setIsEditingText(true)
        setTextDragOffset({ x: x - found.x, y: y - found.y })
      } else {
        const newObj: TextObject = {
          id: uuidv4(),
          text: "New Text",
          x,
          y,
          fontSize: brushSize.value * 2,
          fontFamily: fontFamily.value,
          color: drawingColor.value,
        }
        addTextObject(newObj)
        setSelectedTextId(newObj.id)
        setIsEditingText(true)
      }
    } else {
      isDrawing.value = true
      const ctx = layerCanvas.getContext("2d")
      if (ctx) {
        ctx.beginPath()
        ctx.moveTo(x, y)
        ctx.strokeStyle = tool === "eraser" ? "#FFFFFF" : drawingColor.value
        ctx.lineWidth = brushSize.value
        ctx.lineCap = "round"
        ctx.lineJoin = "round"
        // A click with no drag still leaves a dab.
        ctx.lineTo(x + 0.01, y)
        ctx.stroke()
        scheduleComposite()
      }
    }
  }

  const handleMove = (
    e: JSX.TargetedMouseEvent<HTMLDivElement> | JSX.TargetedTouchEvent<HTMLDivElement>,
  ) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const { x, y } = getCanvasCoordinates(e as any, canvas)

    if (isMovingText.value && selectedTextId.value) {
      const obj = textObjects.value.find((o) => o.id === selectedTextId.value)
      if (obj) {
        updateTextObject(selectedTextId.value, {
          x: x - textDragOffset.value.x,
          y: y - textDragOffset.value.y,
        })
      }
    } else if (isDrawing.value) {
      const layerCanvas = getActiveLayerCanvas()
      const ctx = layerCanvas?.getContext("2d")
      if (ctx) {
        ctx.lineTo(x, y)
        ctx.stroke()
        scheduleComposite()
      }
    }
  }

  const handleEnd = () => {
    if (isDrawing.value) {
      flushComposite()
      saveCanvasState()
    }
    isDrawing.value = false
    setIsMovingText(false)
    setIsEditingText(false)
  }

  const renderOverlay = () => {
    if (!active) return null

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
          {/* Text duplication lives in Wimp.tsx so it also shows with chrome=false. */}
        </div>
      </CanvasOverlay>
    )
  }

  const selectedText = selectedTextId.value
    ? textObjects.value.find((o) => o.id === selectedTextId.value)
    : null

  return (
    <div className="premium-card overflow-hidden">
      <div className="panel-header">
        <div className="flex items-center gap-2">
          {tool === "text" ? <IconType /> : <IconPencil />}
          <h3 className="wimp-section-title">{tool === "text" ? "Text" : "Brush"}</h3>
        </div>
        <p className="wimp-muted mt-0.5">
          {tool === "text"
            ? "Click the canvas to add or edit text"
            : tool === "eraser"
              ? "Drag on the canvas to erase"
              : tool === "eyedropper"
                ? "Click the canvas to pick a color"
                : "Drag on the canvas to draw"}
        </p>
      </div>
      <div className="space-y-4 p-4">
        {tool === "text" && (
          <div className="space-y-3">
            {selectedText ? (
              <div className="space-y-1.5">
                <label className="wimp-field-label block" htmlFor="text-input">
                  Content
                </label>
                <textarea
                  id="text-input"
                  value={selectedText.text}
                  onChange={(e) => {
                    updateTextObject(selectedText.id, { text: e.currentTarget.value })
                  }}
                  className="input-premium min-h-[76px] w-full resize-none p-2.5 text-[13px] font-normal"
                  placeholder="Type your text"
                  autoFocus
                />
              </div>
            ) : (
              <p className="wimp-muted">No text selected. Click the canvas to add text.</p>
            )}

            <div className="space-y-1.5">
              <label className="wimp-field-label block" htmlFor="font-select">
                Font
              </label>
              <select
                id="font-select"
                value={fontFamily.value}
                onChange={(e) => setFontFamily(e.currentTarget.value)}
                className="select-premium"
              >
                <option value="Arial">Arial</option>
                <option value="Georgia">Georgia</option>
                <option value="Courier New">Courier New</option>
              </select>
            </div>

            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={deleteSelectedText}
                disabled={!selectedTextId.value}
                className="btn-premium btn-premium-destructive flex-1"
              >
                <IconTrash />
                Delete
              </button>
              <button
                type="button"
                onClick={bakeText}
                disabled={textObjects.value.length === 0}
                className="btn-premium btn-premium-primary flex-1"
              >
                <IconCheck />
                Bake
              </button>
            </div>
          </div>
        )}

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="wimp-field-label" htmlFor="brush-size">
              {tool === "text" ? "Text size" : "Brush size"}
            </label>
            <span className="badge">{brushSize.value}px</span>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="color"
              id="color-picker"
              value={drawingColor.value}
              onChange={(e) => setDrawingColor(e.currentTarget.value)}
              className="h-8 w-8 shrink-0 cursor-pointer overflow-hidden rounded-[8px] border border-[var(--wimp-border-strong)] bg-transparent p-0"
              aria-label="Drawing color"
            />
            <input
              id="brush-size"
              type="range"
              min="1"
              max="300"
              value={brushSize.value}
              onChange={(e) => setBrushSize(Number(e.currentTarget.value))}
              className="input-slider flex-1"
              aria-label="Brush size"
            />
          </div>
        </div>
      </div>
      {active && renderOverlay()}
    </div>
  )
}
