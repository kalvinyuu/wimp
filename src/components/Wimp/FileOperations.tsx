import { useCallback } from "preact/hooks"
import { useSignal } from "@preact/signals"
import type { FunctionComponent } from "preact"
import {
  canvasRef,
  saveCanvasState,
  triggerFileUpload,
  downloadImage,
  layers,
  compositeLayers,
  saveStructureState,
} from "../../store/canvasStore"

interface FileOperationsProps {
  clearCanvas: () => void
}

const IconFolderOpen: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-3.5 h-3.5"
  >
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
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
    <line x1="10" y1="11" x2="10" y2="17" />
    <line x1="14" y1="11" x2="14" y2="17" />
  </svg>
)

const IconDownload: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-3.5 h-3.5"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
)

const IconFolder: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-4 h-4"
  >
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
  </svg>
)

export const FileOperations: FunctionComponent<FileOperationsProps> = ({ clearCanvas }) => {
  const customWidth = useSignal("800")
  const customHeight = useSignal("600")

  const format = useSignal<string>("png")
  const quality = useSignal<number>(90)
  const scale = useSignal<number>(100)

  const resizeImage = useCallback((width: number, height: number) => {
    const allLayers = layers.value
    if (allLayers.length === 0) return

    saveStructureState()

    for (const layer of allLayers) {
      const srcCanvas = layer.canvas
      const tempCanvas = document.createElement("canvas")
      tempCanvas.width = width
      tempCanvas.height = height
      const tempCtx = tempCanvas.getContext("2d")!
      tempCtx.drawImage(srcCanvas, 0, 0, width, height)

      srcCanvas.width = width
      srcCanvas.height = height
      const srcCtx = srcCanvas.getContext("2d")
      if (srcCtx) {
        srcCtx.drawImage(tempCanvas, 0, 0)
      }
    }

    compositeLayers()
    saveCanvasState()
  }, [])

  const handleExport = () => {
    downloadImage(format.value, quality.value / 100, scale.value / 100)
  }

  return (
    <div className="premium-card overflow-hidden">
      <div className="panel-header">
        <div className="flex items-center gap-2">
          <IconFolder />
          <h3 className="wimp-section-title">Export</h3>
        </div>
        <p className="wimp-muted mt-0.5">Open, resize and export images</p>
      </div>
      <div className="space-y-4 p-4">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="wimp-file-input"
            className="btn-premium btn-premium-secondary w-full cursor-pointer"
          >
            <IconFolderOpen />
            Open image
          </label>
          <button
            type="button"
            className="btn-premium btn-premium-destructive w-full"
            onClick={clearCanvas}
          >
            <IconTrash />
            Clear canvas
          </button>
        </div>

        <div className="space-y-2 border-t border-[var(--wimp-border)] pt-4">
          <p className="wimp-field-label">Canvas size</p>
          <div className="flex gap-2">
            <button
              type="button"
              className="btn-premium btn-premium-secondary flex-1"
              onClick={() => resizeImage(800, 600)}
            >
              800×600
            </button>
            <button
              type="button"
              className="btn-premium btn-premium-secondary flex-1"
              onClick={() => resizeImage(1920, 1080)}
            >
              1920×1080
            </button>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={customWidth.value}
              onChange={(e) => (customWidth.value = e.currentTarget.value)}
              className="input-premium min-w-0 flex-1 text-center"
              placeholder="W"
              aria-label="Custom width"
            />
            <span className="text-[var(--wimp-text-3)]">×</span>
            <input
              type="text"
              value={customHeight.value}
              onChange={(e) => (customHeight.value = e.currentTarget.value)}
              className="input-premium min-w-0 flex-1 text-center"
              placeholder="H"
              aria-label="Custom height"
            />
            <button
              type="button"
              className="btn-premium btn-premium-primary shrink-0"
              onClick={() => {
                const newWidth = parseInt(customWidth.value, 10)
                const newHeight = parseInt(customHeight.value, 10)
                if (!isNaN(newWidth) && !isNaN(newHeight) && newWidth > 0 && newHeight > 0) {
                  resizeImage(newWidth, newHeight)
                }
              }}
            >
              Apply
            </button>
          </div>
        </div>

        <div className="space-y-3 border-t border-[var(--wimp-border)] pt-4">
          <div className="flex items-center gap-2">
            <IconDownload />
            <h4 className="wimp-section-title">Export settings</h4>
          </div>

          <div className="space-y-1.5">
            <label className="wimp-field-label block" htmlFor="format-select">
              Format
            </label>
            <select
              id="format-select"
              value={format.value}
              onChange={(e) => (format.value = e.currentTarget.value)}
              className="select-premium"
            >
              <option value="png">PNG (lossless)</option>
              <option value="jpeg">JPEG (compressed)</option>
              <option value="webp">WebP (efficient)</option>
              <option value="avif">AVIF (compact)</option>
            </select>
          </div>

          {(format.value === "png" ||
            format.value === "jpeg" ||
            format.value === "webp" ||
            format.value === "avif") && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="wimp-field-label" htmlFor={`${format.value}-quality`}>
                  {format.value === "png" ? "Compression" : "Quality"}
                </label>
                <span className="badge">{quality.value}%</span>
              </div>
              <input
                id={`${format.value}-quality`}
                type="range"
                min="1"
                max="100"
                value={quality.value}
                onChange={(e) => (quality.value = parseInt(e.currentTarget.value))}
                className="input-slider w-full"
                aria-label={`${format.value === "png" ? "Compression" : "Quality"} level`}
              />
              {format.value === "png" && (
                <p className="wimp-muted">PNG is always lossless. Higher values use more CPU.</p>
              )}
            </div>
          )}

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="wimp-field-label" id="scale-label">
                Scale
              </label>
              <span className="badge">{scale.value}%</span>
            </div>
            <input
              type="range"
              min="10"
              max="200"
              step="10"
              value={scale.value}
              onChange={(e) => (scale.value = parseInt(e.currentTarget.value))}
              className="input-slider w-full"
              aria-labelledby="scale-label"
            />
            <div className="flex justify-between px-0.5 font-mono text-[10px] text-[var(--wimp-text-3)]">
              <span>10%</span>
              <span>100%</span>
              <span>200%</span>
            </div>
          </div>

          <button
            type="button"
            className="btn-premium btn-premium-primary w-full"
            onClick={handleExport}
          >
            <IconDownload />
            Save as {format.value.toUpperCase()}
          </button>
        </div>
      </div>
    </div>
  )
}
