import { useCallback, useRef } from "preact/hooks"
import { useSignal } from "@preact/signals"
import type { FunctionComponent, JSX } from "preact"
import type { BlendMode } from "../../types/wimp"
import {
  layers,
  activeLayerIndex,
  setActiveLayer,
  addLayer,
  removeLayer,
  duplicateLayer,
  moveLayerUp,
  moveLayerDown,
  moveLayerTo,
  mergeDown,
  flattenLayers,
  setLayerVisibility,
  setLayerOpacity,
  setLayerBlendMode,
  setLayerName,
  toggleLayerLock,
  handleFileAsLayer,
  moveMode,
  setMoveMode,
} from "../../store/canvasStore"

const IconPlus: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-3.5 h-3.5"
  >
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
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

const IconCopy: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-3.5 h-3.5"
  >
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
)

const IconChevronUp: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-3 h-3"
  >
    <polyline points="18 15 12 9 6 15" />
  </svg>
)

const IconChevronDown: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-3 h-3"
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
)

const IconMerge: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-3.5 h-3.5"
  >
    <path d="M8 6h13" />
    <path d="M8 12h13" />
    <path d="M8 18h13" />
    <path d="M3 6h.01" />
    <path d="M3 12h.01" />
    <path d="M3 18h.01" />
  </svg>
)

const IconFlatten: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-3.5 h-3.5"
  >
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
    <line x1="3" y1="9" x2="21" y2="9" />
  </svg>
)

const IconEye: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-3.5 h-3.5"
  >
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
)

const IconEyeOff: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-3.5 h-3.5"
  >
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>
)

const IconLock: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-3 h-3"
  >
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
)

const IconUnlock: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-3 h-3"
  >
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 9.9-1" />
  </svg>
)

const IconUpload: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-3 h-3"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" y1="3" x2="12" y2="15" />
  </svg>
)

const BLEND_MODES: BlendMode[] = [
  "normal",
  "multiply",
  "screen",
  "overlay",
  "darken",
  "lighten",
  "color-dodge",
  "color-burn",
  "hard-light",
  "soft-light",
  "difference",
  "exclusion",
  "hue",
  "saturation",
  "color",
  "luminosity",
]

export const LayersPanel: FunctionComponent = () => {
  const allLayers = layers.value
  const activeIdx = activeLayerIndex.value
  const activeLayer = allLayers[activeIdx]
  const layerFileInputRef = useRef<HTMLInputElement>(null)
  const dragOverIdx = useSignal<number | null>(null)

  const handleNameChange = useCallback((index: number, name: string) => {
    setLayerName(index, name)
  }, [])

  const handleDragStart = useCallback((e: JSX.TargetedDragEvent<HTMLDivElement>, index: number) => {
    e.dataTransfer!.effectAllowed = "move"
    e.dataTransfer!.setData("text/plain", String(index))
    ;(e.currentTarget as HTMLElement).style.opacity = "0.5"
  }, [])

  const handleDragEnd = useCallback((e: JSX.TargetedDragEvent<HTMLDivElement>) => {
    ;(e.currentTarget as HTMLElement).style.opacity = "1"
    dragOverIdx.value = null
  }, [])

  const handleDragOver = useCallback((e: JSX.TargetedDragEvent<HTMLDivElement>, index: number) => {
    e.preventDefault()
    e.dataTransfer!.dropEffect = "move"
    dragOverIdx.value = index
  }, [])

  const handleDragLeave = useCallback(() => {
    dragOverIdx.value = null
  }, [])

  const handleDrop = useCallback((e: JSX.TargetedDragEvent<HTMLDivElement>, toIndex: number) => {
    e.preventDefault()
    const fromIndex = parseInt(e.dataTransfer!.getData("text/plain"), 10)
    if (!isNaN(fromIndex) && fromIndex !== toIndex) {
      moveLayerTo(fromIndex, toIndex)
    }
    dragOverIdx.value = null
  }, [])

  return (
    <div className="premium-card overflow-hidden">
      <input
        type="file"
        ref={layerFileInputRef}
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFileAsLayer(e.currentTarget.files?.[0])}
        aria-label="Import image as layer"
      />
      <div className="panel-header flex items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <IconMerge />
            <h3 className="wimp-section-title">Layers</h3>
          </div>
          <p className="wimp-muted mt-0.5">
            {allLayers.length} layer{allLayers.length !== 1 ? "s" : ""}
          </p>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            className="btn-icon btn-icon-sm"
            onClick={() => addLayer()}
            title="Add layer"
            aria-label="Add layer"
          >
            <IconPlus />
          </button>
          <button
            type="button"
            className="btn-icon btn-icon-sm"
            onClick={() => removeLayer(activeIdx)}
            disabled={allLayers.length <= 1}
            title="Remove layer"
            aria-label="Remove layer"
          >
            <IconTrash />
          </button>
          <button
            type="button"
            className="btn-icon btn-icon-sm"
            onClick={() => duplicateLayer(activeIdx)}
            disabled={!activeLayer}
            title="Duplicate layer"
            aria-label="Duplicate layer"
          >
            <IconCopy />
          </button>
          <button
            type="button"
            className="btn-icon btn-icon-sm"
            onClick={() => layerFileInputRef.current?.click()}
            title="Import image as layer"
            aria-label="Import image as layer"
          >
            <IconUpload />
          </button>
        </div>
      </div>

      <div className="space-y-3 p-4">
        <div className="wimp-scroll flex max-h-52 flex-col gap-1 overflow-y-auto">
          {allLayers.map((layer, index) => {
            const isActive = index === activeIdx
            return (
              <div
                key={layer.id}
                draggable
                onDragStart={(e) => handleDragStart(e, index)}
                onDragEnd={handleDragEnd}
                onDragOver={(e) => handleDragOver(e, index)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, index)}
                className={`flex items-center gap-2 rounded-[8px] border px-2 py-2 cursor-pointer transition-colors ${
                  isActive
                    ? "border-[var(--wimp-accent-border)] bg-[var(--wimp-accent-soft)]"
                    : dragOverIdx.value === index
                      ? "border-dashed border-[var(--wimp-accent-border)] bg-[var(--wimp-surface-2)]"
                      : "border-transparent hover:bg-[var(--wimp-surface-2)]"
                }`}
                onClick={() => setActiveLayer(index)}
              >
                <button
                  type="button"
                  className="shrink-0 text-[var(--wimp-text-3)] hover:text-[var(--wimp-text)] transition-colors"
                  onClick={(e) => {
                    e.stopPropagation()
                    setLayerVisibility(index, !layer.visible)
                  }}
                  title={layer.visible ? "Hide layer" : "Show layer"}
                  aria-label={layer.visible ? "Hide layer" : "Show layer"}
                >
                  {layer.visible ? <IconEye /> : <IconEyeOff />}
                </button>

                <input
                  type="text"
                  value={layer.name}
                  onChange={(e) => handleNameChange(index, e.currentTarget.value)}
                  onClick={(e) => e.stopPropagation()}
                  className="min-w-0 flex-1 border-b border-transparent bg-transparent text-xs font-medium text-[var(--wimp-text)] outline-none focus:border-[var(--wimp-accent-border)]"
                  style={{ lineHeight: "1.4" }}
                />

                <button
                  type="button"
                  className="shrink-0 text-[var(--wimp-text-3)] hover:text-[var(--wimp-text)] transition-colors"
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleLayerLock(index)
                  }}
                  title={layer.locked ? "Unlock layer" : "Lock layer"}
                  aria-label={layer.locked ? "Unlock layer" : "Lock layer"}
                >
                  {layer.locked ? <IconLock /> : <IconUnlock />}
                </button>

                <div className="flex shrink-0 flex-col gap-0.5">
                  <button
                    type="button"
                    className="text-[var(--wimp-text-3)] hover:text-[var(--wimp-text)] disabled:cursor-not-allowed disabled:opacity-30 transition-colors"
                    disabled={index >= allLayers.length - 1}
                    onClick={(e) => {
                      e.stopPropagation()
                      moveLayerUp(index)
                    }}
                    title="Move up"
                    aria-label="Move layer up"
                  >
                    <IconChevronUp />
                  </button>
                  <button
                    type="button"
                    className="text-[var(--wimp-text-3)] hover:text-[var(--wimp-text)] disabled:cursor-not-allowed disabled:opacity-30 transition-colors"
                    disabled={index <= 0}
                    onClick={(e) => {
                      e.stopPropagation()
                      moveLayerDown(index)
                    }}
                    title="Move down"
                    aria-label="Move layer down"
                  >
                    <IconChevronDown />
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        {activeLayer && (
          <div className="space-y-3 border-t border-[var(--wimp-border)] pt-3">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="wimp-field-label">Opacity</label>
                <span className="badge">{activeLayer.opacity}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={activeLayer.opacity}
                onChange={(e) => setLayerOpacity(activeIdx, parseInt(e.currentTarget.value))}
                className="input-slider w-full"
                aria-label="Layer opacity"
              />
            </div>

            <div className="space-y-1.5">
              <label className="wimp-field-label">Blend mode</label>
              <select
                value={activeLayer.blendMode}
                onChange={(e) => setLayerBlendMode(activeIdx, e.currentTarget.value as BlendMode)}
                className="select-premium"
                aria-label="Blend mode"
              >
                {BLEND_MODES.map((mode) => (
                  <option key={mode} value={mode}>
                    {mode}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                className={`btn-premium flex-1 ${
                  moveMode.value ? "btn-premium-primary" : "btn-premium-secondary"
                }`}
                onClick={() => setMoveMode(!moveMode.value)}
                aria-pressed={moveMode.value}
              >
                {moveMode.value ? "Placing…" : "Move layer"}
              </button>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                className="btn-premium btn-premium-secondary flex-1"
                onClick={() => mergeDown(activeIdx)}
                disabled={activeIdx <= 0}
              >
                Merge down
              </button>
              <button
                type="button"
                className="btn-premium btn-premium-secondary flex-1"
                onClick={flattenLayers}
                disabled={allLayers.length <= 1}
              >
                <IconFlatten />
                Flatten
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
