import { useCallback } from "preact/hooks"
import { useSignal, useSignalEffect } from "@preact/signals"
import type { ComponentChildren, FunctionComponent } from "preact"
import {
  canvasRef,
  containerRef,
  overlayRef,
  decorRef,
  fileInputRef,
  handleFileUpload,
  saveCanvasState,
  newDocument,
  zoom,
  pan,
  isPanning,
  canvasSize,
  loadImageUrl,
  attachViewportEvents,
  setIsCanvasMounted,
  downloadImage,
  exportImage,
  loadProject,
  serializeProject,
  currentTool,
  history,
  undo,
  redo,
  zoomIn,
  zoomOut,
  fitToScreen,
  setCurrentTool,
  layers,
  textObjects,
  compositeLayers,
  saveStructureState,
  renderDecor,
} from "./store/canvasStore"
import type { ProjectData } from "./types/wimp"
import type { Tool } from "./types/wimp"
import { debounce } from "./utils/debounce"
import { Toolbar } from "./components/Wimp/Toolbar"
import { CameraCapture } from "./components/Wimp/CameraCapture"
import { CropTools } from "./components/Wimp/CropTools"
import { DrawingTools } from "./components/Wimp/DrawingTools"
import { AdjustmentPanel } from "./components/Wimp/AdjustmentPanel"
import { BlurTools } from "./components/Wimp/BlurTools"
import { FilterPanel } from "./components/Wimp/FilterPanel"
import { FileOperations } from "./components/Wimp/FileOperations"
import { LayersPanel } from "./components/Wimp/LayersPanel"
import { MoveLayerTool } from "./components/Wimp/MoveLayerTool"
import { TextOverlay } from "./components/Wimp/TextOverlay"

interface WimpProps {
  initialImageUrl?: string
  isExtension?: boolean
  /** Load a previously serialized project (takes precedence over initialImageUrl). */
  initialProject?: ProjectData | null
  /** Debounced autosave callback; receives the serialized project. */
  onProjectChange?: (data: ProjectData) => void
  /** Save the edited canvas to the host's asset library. */
  onSaveImage?: (file: File) => Promise<{ url?: string; assetId?: number } | void>
  /** Hide header/sidebar chrome for embedding (canvas only). */
  chrome?: boolean
  /** Standalone mode: show the Image / Video switch in the header and mobile menu. */
  modeSwitch?: boolean
}

const IconFolderOpen: FunctionComponent = () => (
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

const IconDownload: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-4 h-4"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
)

const IconSave: FunctionComponent = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-4 h-4"
  >
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
    <polyline points="17 21 17 13 7 13 7 21" />
    <polyline points="7 3 7 8 15 8" />
  </svg>
)

const WimpMark: FunctionComponent = () => (
  <span
    aria-hidden="true"
    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[var(--wimp-border-strong)] bg-[var(--wimp-surface-2)] text-[11px] font-semibold text-[var(--wimp-accent)]"
  >
    W
  </span>
)

type MobilePanel = "tools" | "adjust" | "filters" | "layers" | "menu"

const SHEET_TITLES: Record<MobilePanel, string> = {
  tools: "Tools",
  adjust: "Adjust",
  filters: "Filters",
  layers: "Layers",
  menu: "More",
}

const MOBILE_TOOLS: { id: Tool; label: string }[] = [
  { id: "crop", label: "Crop" },
  { id: "pencil", label: "Draw" },
  { id: "eraser", label: "Erase" },
  { id: "text", label: "Text" },
  { id: "blur", label: "Blur" },
  { id: "eyedropper", label: "Pick" },
]

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const

const IconTools: FunctionComponent = () => (
  <svg viewBox="0 0 24 24" {...stroke} className="h-5 w-5">
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
  </svg>
)

const IconSliders: FunctionComponent = () => (
  <svg viewBox="0 0 24 24" {...stroke} className="h-5 w-5">
    <line x1="4" y1="21" x2="4" y2="14" />
    <line x1="4" y1="10" x2="4" y2="3" />
    <line x1="12" y1="21" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12" y2="3" />
    <line x1="20" y1="21" x2="20" y2="16" />
    <line x1="20" y1="12" x2="20" y2="3" />
    <line x1="1" y1="14" x2="7" y2="14" />
    <line x1="9" y1="8" x2="15" y2="8" />
    <line x1="17" y1="16" x2="23" y2="16" />
  </svg>
)

const IconFilter: FunctionComponent = () => (
  <svg viewBox="0 0 24 24" {...stroke} className="h-5 w-5">
    <path d="M19 3H5a2 2 0 0 0-2 2v1.5L10 14v6l4 2v-8L21 6.5V5a2 2 0 0 0-2-2z" />
  </svg>
)

const IconLayers: FunctionComponent = () => (
  <svg viewBox="0 0 24 24" {...stroke} className="h-5 w-5">
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </svg>
)

const IconMenu: FunctionComponent = () => (
  <svg viewBox="0 0 24 24" {...stroke} className="h-5 w-5">
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
)

const IconUndo: FunctionComponent = () => (
  <svg viewBox="0 0 24 24" {...stroke} className="h-4 w-4">
    <path d="M3 7v6h6" />
    <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13" />
  </svg>
)

const IconRedo: FunctionComponent = () => (
  <svg viewBox="0 0 24 24" {...stroke} className="h-4 w-4">
    <path d="M21 7v6h-6" />
    <path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3L21 13" />
  </svg>
)

const WimpContent: FunctionComponent<WimpProps> = ({
  initialImageUrl,
  initialProject,
  onProjectChange,
  onSaveImage,
  chrome,
  modeSwitch,
}) => {
  const showChrome = chrome !== false
  const cameraOpen = useSignal(false)
  const saving = useSignal(false)
  const saveNotice = useSignal("")
  const saveError = useSignal("")
  const mobilePanel = useSignal<MobilePanel | null>(null)

  useSignalEffect(() => {
    // Mount with an editable document. With no initial content the store has
    // zero layers, so the canvas is blank and every tool no-ops; initial content
    // creates its own sized layer in the effects below.
    if (layers.peek().length === 0 && !initialProject && !initialImageUrl) {
      newDocument()
    }
    if (history.peek() === 0) {
      saveCanvasState()
    }
  })

  useSignalEffect(() => {
    attachViewportEvents(containerRef.current)
    return () => attachViewportEvents(null)
  })

  useSignalEffect(() => {
    if (initialProject) {
      loadProject(initialProject)
    } else if (initialImageUrl) {
      loadImageUrl(initialImageUrl)
    }
  })

  // Zero-friction ingest: drop an image anywhere, or paste one from the
  // clipboard, and it becomes the document (handleFileUpload builds the sized
  // Background layer and auto-fits). No need to find the "Open" button first.
  useSignalEffect(() => {
    const onDragOver = (e: DragEvent) => {
      if (e.dataTransfer?.types?.includes("Files")) e.preventDefault()
    }
    const onDrop = (e: DragEvent) => {
      const file = e.dataTransfer?.files?.[0]
      if (!file || !file.type.startsWith("image/")) return
      e.preventDefault()
      handleFileUpload(file)
    }
    const onPaste = (e: ClipboardEvent) => {
      const item = Array.from(e.clipboardData?.items ?? []).find((i) => i.type.startsWith("image/"))
      const file = item?.getAsFile()
      if (file) handleFileUpload(file)
    }
    window.addEventListener("dragover", onDragOver)
    window.addEventListener("drop", onDrop)
    window.addEventListener("paste", onPaste)
    return () => {
      window.removeEventListener("dragover", onDragOver)
      window.removeEventListener("drop", onDrop)
      window.removeEventListener("paste", onPaste)
    }
  })

  useSignalEffect(() => {
    if (!onProjectChange) return
    const save = debounce(async () => {
      const data = await serializeProject()
      if (data) onProjectChange(data)
    }, 500)
    const unsubLayers = layers.subscribe(save)
    const unsubText = textObjects.subscribe(save)
    return () => {
      unsubLayers()
      unsubText()
    }
  })

  useSignalEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const mod = e.ctrlKey || e.metaKey
      if (!mod) return
      if (e.key === "z") {
        e.preventDefault()
        undo()
      } else if (e.key === "y") {
        e.preventDefault()
        redo()
      } else if (e.key === "=" || e.key === "+") {
        e.preventDefault()
        zoomIn()
      } else if (e.key === "-") {
        e.preventDefault()
        zoomOut()
      } else if (e.key === "0") {
        e.preventDefault()
        fitToScreen()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  })

  const setContainerRef = useCallback((node: HTMLElement | null) => {
    containerRef.current = node as HTMLDivElement | null
    if (node !== null) {
      setIsCanvasMounted(true)
    }
  }, [])

  const setOverlayRef = useCallback((node: HTMLDivElement | null) => {
    overlayRef.current = node
  }, [])

  const setCanvasRef = useCallback((node: HTMLCanvasElement | null) => {
    canvasRef.current = node
  }, [])

  const setDecorRef = useCallback((node: HTMLCanvasElement | null) => {
    decorRef.current = node
    if (node) renderDecor()
  }, [])

  const clearCanvas = useCallback(() => {
    const allLayers = layers.value
    if (allLayers.length === 0) return

    saveStructureState()

    for (const layer of allLayers) {
      const ctx = layer.canvas.getContext("2d")
      if (ctx) {
        ctx.clearRect(0, 0, layer.canvas.width, layer.canvas.height)
      }
    }
    compositeLayers()
    saveCanvasState()
  }, [])

  const tool = currentTool.value
  const crosshairTool =
    tool === "pencil" ||
    tool === "eraser" ||
    tool === "text" ||
    tool === "eyedropper" ||
    tool === "blur"
  const cursor = isPanning.value ? "grabbing" : crosshairTool ? "crosshair" : "grab"
  const doc = canvasSize.value
  const suiteHref = (() => {
    if (typeof window === "undefined") return "/apps"
    const host = window.location.hostname.toLowerCase()
    if (host === "localhost" || host.endsWith(".localhost")) return "http://localhost:3001/apps"
    if (host === "shopg41.com" || host === "www.shopg41.com") return "/apps"
    if (host.endsWith(".shopg41.com")) return "https://shopg41.com/apps"
    return "/apps"
  })()
  const platformBase = (() => {
    if (typeof window === "undefined") return "http://localhost:3001"
    const host = window.location.hostname.toLowerCase()
    if (host === "localhost" || host.endsWith(".localhost")) return "http://localhost:3001"
    if (host === "shopg41.com" || host.endsWith(".shopg41.com")) return "https://shopg41.com"
    return window.location.origin
  })()

  const saveToLibrary = async () => {
    if (!onSaveImage || saving.value) return
    saving.value = true
    saveNotice.value = ""
    saveError.value = ""
    try {
      const blob = await exportImage("png", 0.92, 1)
      if (!blob) throw new Error("Nothing to save yet")
      const file = new File([blob], `wimp-${Date.now()}.png`, { type: "image/png" })
      const result = await onSaveImage(file)
      saveNotice.value =
        result && "url" in result && result.url ? "Saved to your library." : "Saved."
    } catch (e) {
      saveError.value = (e as Error).message
    } finally {
      saving.value = false
    }
  }

  const dockItem = (
    label: string,
    icon: ComponentChildren,
    onPress: () => void,
    active = false,
  ) => (
    <button
      key={label}
      type="button"
      onClick={onPress}
      aria-pressed={active}
      className={`flex min-w-0 flex-1 flex-col items-center gap-1 rounded-lg py-1.5 text-[10px] font-medium ${
        active
          ? "bg-[var(--wimp-surface-2)] text-[var(--wimp-text)]"
          : "text-[var(--wimp-text-3)] hover:text-[var(--wimp-text)]"
      }`}
    >
      {icon}
      <span className="truncate">{label}</span>
    </button>
  )

  return (
    <div
      className={`wimp-shell flex flex-col overflow-hidden bg-[var(--wimp-bg)] text-[var(--wimp-text)] selection:bg-[#e2a03f]/25 font-sans relative ${showChrome ? "h-dvh" : "h-full"}`}
    >
      <input
        id="wimp-file-input"
        type="file"
        ref={fileInputRef}
        onChange={(e) => handleFileUpload(e.currentTarget.files?.[0])}
        className="hidden"
        accept="image/*"
        aria-label="Upload image file"
      />

      {/* Phone: slim top bar, canvas, bottom dock. Desktop: header, tool strip,
          canvas, right inspector. */}
      {showChrome && (
        <header className="wimp-header flex h-14 shrink-0 items-center justify-between gap-3 px-3 md:px-4 z-50">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex items-center gap-2">
              <WimpMark />
              <h1 className="text-[15px] font-semibold text-[var(--wimp-text)]">wimp</h1>
            </div>
            {modeSwitch && (
              <nav
                aria-label="Editor mode"
                className="hidden sm:flex items-center gap-0.5 rounded-[10px] border border-[var(--wimp-border)] bg-[var(--wimp-bg)] p-1"
              >
                <a href="#" aria-current="page" className="wimp-mode-tab">
                  Image
                </a>
                <a href="#video" className="wimp-mode-tab">
                  Video
                </a>
              </nav>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              className="btn-icon md:hidden"
              onClick={undo}
              aria-label="Undo"
              title="Undo"
            >
              <IconUndo />
            </button>
            <button
              type="button"
              className="btn-icon md:hidden"
              onClick={redo}
              aria-label="Redo"
              title="Redo"
            >
              <IconRedo />
            </button>
            <button
              onClick={() => downloadImage("png")}
              className="btn-premium btn-premium-primary md:hidden"
            >
              Export
            </button>

            <div className="hidden md:flex items-center gap-1.5">
              <details className="relative">
                <summary className="premium-button cursor-pointer list-none">Menu</summary>
                <div className="absolute right-0 z-[70] mt-2 w-44 rounded-[12px] border border-[var(--wimp-border)] bg-[var(--wimp-surface)] p-1.5 text-xs">
                  {modeSwitch && (
                    <a
                      href="#video"
                      className="block rounded-lg px-2.5 py-2 font-medium text-[var(--wimp-text-2)] hover:bg-[var(--wimp-surface-2)] hover:text-[var(--wimp-text)]"
                    >
                      Video editor
                    </a>
                  )}
                  <a
                    href={suiteHref}
                    className="block rounded-lg px-2.5 py-2 font-medium text-[var(--wimp-text-2)] hover:bg-[var(--wimp-surface-2)] hover:text-[var(--wimp-text)]"
                  >
                    All apps
                  </a>
                  <a
                    href={`${platformBase}/apps`}
                    className="block rounded-lg px-2.5 py-2 font-medium text-[var(--wimp-text-2)] hover:bg-[var(--wimp-surface-2)] hover:text-[var(--wimp-text)]"
                  >
                    Files
                  </a>
                  <a
                    href={`${platformBase}/sign-in`}
                    className="block rounded-lg px-2.5 py-2 font-medium text-[var(--wimp-text-2)] hover:bg-[var(--wimp-surface-2)] hover:text-[var(--wimp-text)]"
                  >
                    Sign in
                  </a>
                  <a
                    href={`${platformBase}/account`}
                    className="block rounded-lg px-2.5 py-2 font-medium text-[var(--wimp-text-2)] hover:bg-[var(--wimp-surface-2)] hover:text-[var(--wimp-text)]"
                  >
                    Account
                  </a>
                </div>
              </details>
              <label htmlFor="wimp-file-input" className="premium-button cursor-pointer">
                <IconFolderOpen />
                Open
              </label>
              <button onClick={() => downloadImage("png")} className="premium-button-indigo">
                <IconDownload />
                Export
              </button>
              {onSaveImage && (
                <button
                  onClick={saveToLibrary}
                  disabled={saving.value}
                  className="premium-button disabled:opacity-40"
                >
                  <IconSave />
                  {saving.value ? "Saving…" : "Save to library"}
                </button>
              )}
            </div>
          </div>
        </header>
      )}

      {showChrome && (
        <div className="hidden md:flex items-center gap-1 border-b border-[var(--wimp-border)] bg-[var(--wimp-surface)] px-4 py-1.5 shrink-0 z-40">
          <Toolbar onCamera={() => (cameraOpen.value = true)} />
          <p className="ml-auto text-[11px] text-[var(--wimp-text-3)]">
            Drop or paste an image, or open one
          </p>
        </div>
      )}

      {(saveNotice.value || saveError.value) && (
        <div
          role="status"
          className={`fixed right-4 top-16 md:right-6 md:top-[64px] z-[70] rounded-[10px] border px-3 py-2 text-xs font-medium ${
            saveError.value
              ? "border-[rgba(219,122,103,0.4)] bg-[var(--wimp-surface-2)] text-[var(--wimp-danger)]"
              : "border-[rgba(134,169,129,0.4)] bg-[var(--wimp-surface-2)] text-[var(--wimp-ok)]"
          }`}
        >
          {saveError.value || saveNotice.value}
        </div>
      )}

      <div className="flex flex-1 overflow-hidden relative">
        <main
          ref={setContainerRef}
          className="wimp-stage flex-1 relative overflow-hidden flex items-center justify-center p-3 md:p-8"
          style={{ cursor, touchAction: "none" }}
        >
          <div
            className="relative shrink-0"
            style={{ width: doc.width * zoom.value, height: doc.height * zoom.value }}
          >
            <div
              ref={setOverlayRef}
              className="absolute left-0 top-0 origin-top-left overflow-hidden border border-[var(--wimp-border)] bg-[var(--wimp-surface)] shadow-[0_20px_60px_rgba(0,0,0,0.45)]"
              style={{
                width: doc.width,
                height: doc.height,
                transform: `translate(${pan.value.x}px, ${pan.value.y}px) scale(${zoom.value})`,
                transition: isPanning.value ? "none" : "transform 150ms ease",
              }}
            >
              <canvas
                ref={setCanvasRef}
                width={800}
                height={600}
                className="block"
                style={{ cursor }}
                aria-label="Canvas for image editing"
              />
              <canvas
                ref={setDecorRef}
                width={800}
                height={600}
                className="absolute inset-0 pointer-events-none"
                aria-hidden="true"
              />
              <TextOverlay />
            </div>
          </div>
          <MoveLayerTool />
        </main>

        {showChrome && (
          <aside className="wimp-inspector hidden md:flex w-[320px] shrink-0 flex-col overflow-y-auto border-l border-[var(--wimp-border)] bg-[var(--wimp-surface)] wimp-scroll z-40">
            <LayersPanel />

            <div key={tool}>
              {tool === "crop" && <CropTools />}
              {tool === "pencil" && <DrawingTools />}
              {tool === "eraser" && <DrawingTools />}
              {tool === "text" && <DrawingTools />}
              {tool === "blur" && <BlurTools />}
            </div>

            <AdjustmentPanel />
            <FilterPanel />
            <FileOperations clearCanvas={clearCanvas} />
          </aside>
        )}
      </div>

      {showChrome && (
        <nav
          aria-label="Editor tools"
          className="md:hidden flex shrink-0 items-stretch gap-0.5 border-t border-[var(--wimp-border)] bg-[var(--wimp-surface)] px-1 pt-1 pb-[calc(0.25rem+env(safe-area-inset-bottom))] z-40"
        >
          <label
            htmlFor="wimp-file-input"
            className="flex min-w-0 flex-1 cursor-pointer flex-col items-center gap-1 rounded-lg py-1.5 text-[10px] font-medium text-[var(--wimp-text-3)] hover:text-[var(--wimp-text)]"
          >
            <IconFolderOpen />
            <span>Open</span>
          </label>
          {dockItem(
            "Tools",
            <IconTools />,
            () => (mobilePanel.value = "tools"),
            mobilePanel.value === "tools",
          )}
          {dockItem(
            "Adjust",
            <IconSliders />,
            () => (mobilePanel.value = "adjust"),
            mobilePanel.value === "adjust",
          )}
          {dockItem(
            "Filters",
            <IconFilter />,
            () => (mobilePanel.value = "filters"),
            mobilePanel.value === "filters",
          )}
          {dockItem(
            "Layers",
            <IconLayers />,
            () => (mobilePanel.value = "layers"),
            mobilePanel.value === "layers",
          )}
          {dockItem(
            "More",
            <IconMenu />,
            () => (mobilePanel.value = "menu"),
            mobilePanel.value === "menu",
          )}
        </nav>
      )}

      {showChrome && mobilePanel.value && (
        <div
          className="fixed inset-0 z-[55] md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={SHEET_TITLES[mobilePanel.value]}
        >
          <button
            type="button"
            className="absolute inset-0 bg-black/60"
            aria-label="Close panel"
            onClick={() => (mobilePanel.value = null)}
          />
          <div className="absolute inset-x-0 bottom-0 flex max-h-[78dvh] flex-col rounded-t-[16px] border-t border-[var(--wimp-border)] bg-[var(--wimp-surface)]">
            <div className="flex items-center justify-between border-b border-[var(--wimp-border)] px-4 py-3">
              <h2 className="wimp-section-title">{SHEET_TITLES[mobilePanel.value]}</h2>
              <button
                type="button"
                className="btn-premium btn-premium-secondary"
                onClick={() => (mobilePanel.value = null)}
              >
                Done
              </button>
            </div>
            <div className="wimp-scroll overflow-y-auto p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
              {mobilePanel.value === "tools" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-2">
                    {MOBILE_TOOLS.map(({ id, label }) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setCurrentTool(id)}
                        aria-pressed={tool === id}
                        className={`min-h-9 rounded-[8px] border px-3 py-2 text-xs font-medium transition-colors ${
                          tool === id
                            ? "border-[var(--wimp-accent-border)] bg-[var(--wimp-accent-soft)] text-[var(--wimp-accent)]"
                            : "border-[var(--wimp-border-strong)] bg-[var(--wimp-surface-2)] text-[var(--wimp-text-2)] hover:text-[var(--wimp-text)]"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  <div className="rounded-[10px] border border-[var(--wimp-border)] bg-[var(--wimp-surface-2)] p-2">
                    <Toolbar />
                  </div>

                  <div key={tool}>
                    {tool === "crop" && <CropTools />}
                    {tool === "pencil" && <DrawingTools />}
                    {tool === "eraser" && <DrawingTools />}
                    {tool === "text" && <DrawingTools />}
                    {tool === "blur" && <BlurTools />}
                  </div>

                  <button
                    type="button"
                    onClick={clearCanvas}
                    className="btn-premium btn-premium-destructive w-full"
                  >
                    Clear canvas
                  </button>
                </div>
              )}

              {mobilePanel.value === "adjust" && <AdjustmentPanel />}
              {mobilePanel.value === "filters" && <FilterPanel />}
              {mobilePanel.value === "layers" && <LayersPanel />}

              {mobilePanel.value === "menu" && (
                <div className="space-y-4">
                  <div className="grid gap-1 text-[13px] font-medium">
                    <button
                      type="button"
                      onClick={() => {
                        mobilePanel.value = null
                        cameraOpen.value = true
                      }}
                      className="rounded-lg px-3 py-2 text-left text-[var(--wimp-text-2)] hover:bg-[var(--wimp-surface-2)] hover:text-[var(--wimp-text)]"
                    >
                      Take a photo
                    </button>
                    {onSaveImage && (
                      <button
                        type="button"
                        onClick={() => {
                          mobilePanel.value = null
                          void saveToLibrary()
                        }}
                        className="rounded-lg px-3 py-2 text-left text-[var(--wimp-text-2)] hover:bg-[var(--wimp-surface-2)] hover:text-[var(--wimp-text)]"
                      >
                        Save to library
                      </button>
                    )}
                    {modeSwitch && (
                      <a
                        href="#video"
                        onClick={() => (mobilePanel.value = null)}
                        className="rounded-lg px-3 py-2 text-[var(--wimp-text-2)] hover:bg-[var(--wimp-surface-2)] hover:text-[var(--wimp-text)]"
                      >
                        Video editor
                      </a>
                    )}
                    <a
                      href={suiteHref}
                      className="rounded-lg px-3 py-2 text-[var(--wimp-text-2)] hover:bg-[var(--wimp-surface-2)] hover:text-[var(--wimp-text)]"
                    >
                      All apps
                    </a>
                    <a
                      href={`${platformBase}/sign-in`}
                      className="rounded-lg px-3 py-2 text-[var(--wimp-text-2)] hover:bg-[var(--wimp-surface-2)] hover:text-[var(--wimp-text)]"
                    >
                      Sign in
                    </a>
                    <a
                      href={`${platformBase}/account`}
                      className="rounded-lg px-3 py-2 text-[var(--wimp-text-2)] hover:bg-[var(--wimp-surface-2)] hover:text-[var(--wimp-text)]"
                    >
                      Account
                    </a>
                  </div>
                  <FileOperations clearCanvas={clearCanvas} />
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {cameraOpen.value && (
        <CameraCapture
          onCapture={(file) => handleFileUpload(file)}
          onClose={() => (cameraOpen.value = false)}
        />
      )}
    </div>
  )
}

export const Wimp: FunctionComponent<WimpProps> = (props) => <WimpContent {...props} />

export default Wimp
