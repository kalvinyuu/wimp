import { useCallback } from "preact/hooks"
import type { FunctionComponent } from "preact"
import {
  saveCanvasState,
  undo,
  redo,
  zoom,
  historyIndex,
  history,
  zoomIn,
  zoomOut,
  fitToScreen,
  currentTool,
  setCurrentTool,
  getActiveLayerCanvas,
  compositeLayers,
} from "../../store/canvasStore"
import type { Tool } from "../../types/wimp"

interface ToolbarProps {
  isExtension?: boolean
  onCamera?: () => void
  /** Stack the controls into a left-hand rail instead of a horizontal row. */
  vertical?: boolean
}

const IconCamera: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
    <circle cx="12" cy="13" r="4" />
  </svg>
)

const IconCrop: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M6.13 1L6 16a2 2 0 0 0 2 2h15" />
    <path d="M1 6.13L16 6a2 2 0 0 1 2 2v15" />
  </svg>
)

const IconPencil: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
  </svg>
)

const IconEraser: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20 20H7L3 16c-.6-.6-.6-1.5 0-2.1l10-10c.6-.6 1.5-.6 2.1 0l6.9 6.9c.6.6.6 1.5 0 2.1L14 21" />
    <path d="M6 11l8 8" />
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
  >
    <polyline points="4 7 4 4 20 4 20 7" />
    <line x1="9" y1="20" x2="15" y2="20" />
    <line x1="12" y1="4" x2="12" y2="20" />
  </svg>
)

const IconDroplet: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
  </svg>
)

const IconEyedropper: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M2 22l1-1h3l9-9" />
    <path d="M3 21l9-9" />
    <circle cx="18" cy="5" r="3" />
    <path d="M21 8l-3-3" />
    <path d="M21 9l-4 4" />
  </svg>
)

const TOOLS: { id: Tool; label: string; Icon: FunctionComponent }[] = [
  { id: "crop", label: "Crop", Icon: IconCrop },
  { id: "pencil", label: "Pencil", Icon: IconPencil },
  { id: "eraser", label: "Eraser", Icon: IconEraser },
  { id: "text", label: "Text", Icon: IconType },
  { id: "blur", label: "Blur", Icon: IconDroplet },
  { id: "eyedropper", label: "Eyedropper", Icon: IconEyedropper },
]

const IconUndo: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M3 7v6h6" />
    <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13" />
  </svg>
)

const IconRedo: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 7v6h-6" />
    <path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3L21 13" />
  </svg>
)

const IconRotateCw: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    <polyline points="21 3 21 9 15 9" />
  </svg>
)

const IconRotate180: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2" />
  </svg>
)

const IconFlipHorizontal: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M3 12h18" />
    <path d="M7 8l-4 4 4 4" />
    <path d="M17 8l4 4-4 4" />
  </svg>
)

const IconFlipVertical: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 3v18" />
    <path d="M8 7l4-4 4 4" />
    <path d="M8 17l4 4 4-4" />
  </svg>
)

const IconZoomIn: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
    <line x1="11" y1="8" x2="11" y2="14" />
    <line x1="8" y1="11" x2="14" y2="11" />
  </svg>
)

const IconZoomOut: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
    <line x1="8" y1="11" x2="14" y2="11" />
  </svg>
)

const IconMaximize: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M8 3H5a2 2 0 0 0-2 2v3" />
    <path d="M21 8V5a2 2 0 0 0-2-2h-3" />
    <path d="M3 16v3a2 2 0 0 0 2 2h3" />
    <path d="M16 21h3a2 2 0 0 0 2-2v-3" />
  </svg>
)

export const Toolbar: FunctionComponent<ToolbarProps> = ({ onCamera, vertical }) => {
  const canUndo = historyIndex.value > 0
  const canRedo = historyIndex.value < history.value - 1
  const tool = currentTool.value

  const rotateImage = useCallback((degrees: number) => {
    const canvas = getActiveLayerCanvas()
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const tempCanvas = document.createElement("canvas")
    const tempCtx = tempCanvas.getContext("2d")!

    if (degrees === 90 || degrees === 270) {
      tempCanvas.width = canvas.height
      tempCanvas.height = canvas.width
    } else {
      tempCanvas.width = canvas.width
      tempCanvas.height = canvas.height
    }

    tempCtx.translate(tempCanvas.width / 2, tempCanvas.height / 2)
    tempCtx.rotate((degrees * Math.PI) / 180)
    tempCtx.drawImage(canvas, -canvas.width / 2, -canvas.height / 2)

    canvas.width = tempCanvas.width
    canvas.height = tempCanvas.height
    ctx.drawImage(tempCanvas, 0, 0)
    saveCanvasState()
    compositeLayers()
  }, [])

  const flipImage = useCallback((direction: "horizontal" | "vertical") => {
    const canvas = getActiveLayerCanvas()
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const tempCanvas = document.createElement("canvas")
    tempCanvas.width = canvas.width
    tempCanvas.height = canvas.height
    const tempCtx = tempCanvas.getContext("2d")!

    if (direction === "horizontal") {
      tempCtx.scale(-1, 1)
      tempCtx.drawImage(canvas, -canvas.width, 0)
    } else {
      tempCtx.scale(1, -1)
      tempCtx.drawImage(canvas, 0, -canvas.height)
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(tempCanvas, 0, 0)
    saveCanvasState()
    compositeLayers()
  }, [])

  return (
    <div className={`toolbar-container toolbar-horizontal${vertical ? " toolbar-vertical" : ""}`}>
      {onCamera && (
        <>
          <div className="toolbar-group">
            <button
              type="button"
              className="btn-tool"
              onClick={(e) => {
                e.stopPropagation()
                onCamera()
              }}
              title="Take a photo"
              aria-label="Take a photo"
            >
              <IconCamera />
            </button>
          </div>
          <div className="toolbar-divider" />
        </>
      )}

      <div className="toolbar-group">
        <button
          type="button"
          className="btn-tool"
          onClick={(e) => {
            e.stopPropagation()
            undo()
          }}
          disabled={!canUndo}
          title="Undo (Ctrl+Z)"
          aria-label="Undo"
          aria-disabled={!canUndo}
        >
          <IconUndo />
        </button>
        <button
          type="button"
          className="btn-tool"
          onClick={(e) => {
            e.stopPropagation()
            redo()
          }}
          disabled={!canRedo}
          title="Redo (Ctrl+Y)"
          aria-label="Redo"
          aria-disabled={!canRedo}
        >
          <IconRedo />
        </button>
      </div>

      <div className="toolbar-divider" />

      <div className="toolbar-group">
        {TOOLS.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            className={`btn-tool ${tool === id ? "active" : ""}`}
            onClick={(e) => {
              e.stopPropagation()
              setCurrentTool(id)
            }}
            title={label}
            aria-label={label}
            aria-pressed={tool === id}
          >
            <Icon />
          </button>
        ))}
      </div>

      <div className="toolbar-divider" />

      <div className="toolbar-group">
        <button
          type="button"
          className="btn-tool"
          onClick={(e) => {
            e.stopPropagation()
            rotateImage(90)
          }}
          title="Rotate 90 degrees clockwise"
          aria-label="Rotate 90 degrees clockwise"
        >
          <IconRotateCw />
        </button>
        <button
          type="button"
          className="btn-tool"
          onClick={(e) => {
            e.stopPropagation()
            rotateImage(180)
          }}
          title="Rotate 180 degrees"
          aria-label="Rotate 180 degrees"
        >
          <IconRotate180 />
        </button>
      </div>

      <div className="toolbar-divider" />

      <div className="toolbar-group">
        <button
          type="button"
          className="btn-tool"
          onClick={(e) => {
            e.stopPropagation()
            flipImage("horizontal")
          }}
          title="Flip horizontal"
          aria-label="Flip horizontal"
        >
          <IconFlipHorizontal />
        </button>
        <button
          type="button"
          className="btn-tool"
          onClick={(e) => {
            e.stopPropagation()
            flipImage("vertical")
          }}
          title="Flip vertical"
          aria-label="Flip vertical"
        >
          <IconFlipVertical />
        </button>
      </div>

      <div className="toolbar-divider" />

      <div className="toolbar-group">
        <button
          type="button"
          className="btn-icon-sm btn-icon"
          onClick={(e) => {
            e.stopPropagation()
            zoomOut()
          }}
          title="Zoom out (Ctrl+-)"
          aria-label="Zoom out"
        >
          <IconZoomOut />
        </button>
        <span className="zoom-display" role="status" aria-live="polite">
          {Math.round(zoom.value * 100)}%
        </span>
        <button
          type="button"
          className="btn-icon-sm btn-icon"
          onClick={(e) => {
            e.stopPropagation()
            zoomIn()
          }}
          title="Zoom in (Ctrl++)"
          aria-label="Zoom in"
        >
          <IconZoomIn />
        </button>
      </div>

      <div className="toolbar-group">
        <button
          type="button"
          className="btn-icon-sm btn-icon"
          onClick={(e) => {
            e.stopPropagation()
            fitToScreen()
          }}
          title="Fit to screen (Ctrl+0)"
          aria-label="Fit to screen"
        >
          <IconMaximize />
        </button>
      </div>
    </div>
  )
}
