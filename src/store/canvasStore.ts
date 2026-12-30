import { signal } from "@preact/signals"
import { v4 as uuidv4 } from "uuid"
import type {
  Tool,
  CropState,
  ResizeHandle,
  Filter,
  BlurMode,
  Point,
  TextObject,
  Layer,
  BlendMode,
  HistoryEntry,
  LayerSnapshot,
  ProjectData,
  LayerJSON,
  TextBoxJSON,
  TextRenderer,
  TextBaker,
  PanelDecorator,
  PanelGeometry,
} from "../types/wimp"

export type {
  Tool,
  CropState,
  ResizeHandle,
  Filter,
  BlurMode,
  Point,
  TextObject,
  Layer,
  BlendMode,
  HistoryEntry,
  LayerSnapshot,
  ProjectData,
  LayerJSON,
  TextBoxJSON,
  TextRenderer,
  TextBaker,
  PanelDecorator,
  PanelGeometry,
}

const clampZoom = (value: number): number => Math.min(Math.max(value, 0.1), 10)

// ---------------------------------------------------------------------------
// DOM refs (module-scoped, non-reactive)
// ---------------------------------------------------------------------------
export const canvasRef = { current: null as HTMLCanvasElement | null }
export const containerRef = { current: null as HTMLDivElement | null }
export const overlayRef = { current: null as HTMLDivElement | null }
/** Live decoration surface, drawn over the composite (see PanelDecorator). */
export const decorRef = { current: null as HTMLCanvasElement | null }
export const fileInputRef = { current: null as HTMLInputElement | null }

// ---------------------------------------------------------------------------
// Blend mode → Canvas globalCompositeOperation mapping
// ---------------------------------------------------------------------------
const BLEND_MODE_MAP: Record<BlendMode, GlobalCompositeOperation> = {
  normal: "source-over",
  multiply: "multiply",
  screen: "screen",
  overlay: "overlay",
  darken: "darken",
  lighten: "lighten",
  "color-dodge": "color-dodge",
  "color-burn": "color-burn",
  "hard-light": "hard-light",
  "soft-light": "soft-light",
  difference: "difference",
  exclusion: "exclusion",
  hue: "hue",
  saturation: "saturation",
  color: "color",
  luminosity: "luminosity",
}

// ---------------------------------------------------------------------------
// State signals
// ---------------------------------------------------------------------------
export const currentTool = signal<Tool>("crop")

export const drawingColor = signal<string>("#e2a03f")
export const brushSize = signal<number>(5)
export const fontFamily = signal<string>("Arial")

export const textObjects = signal<TextObject[]>([])
export const selectedTextId = signal<string | null>(null)
export const isMovingText = signal<boolean>(false)
export const isEditingText = signal<boolean>(false)
export const textDragOffset = signal<Point>({ x: 0, y: 0 })

// ---------------------------------------------------------------------------
// Host text hooks (keeps wimp core TipTap-free). Registered by the host app.
// ---------------------------------------------------------------------------
let textRendererFn: TextRenderer | null = null
let textBakerFn: TextBaker | null = null

export const registerTextRenderer = (fn: TextRenderer): void => {
  textRendererFn = fn
}

export const registerTextBaker = (fn: TextBaker): void => {
  textBakerFn = fn
}

export const getTextRenderer = (): TextRenderer | null => textRendererFn
export const getTextBaker = (): TextBaker | null => textBakerFn

// ---------------------------------------------------------------------------
// Host panel-decoration hooks (paper texture, border frame). Kept generic so
// wimp carries no card-domain knowledge.
// ---------------------------------------------------------------------------
let panelBackdropFn: PanelDecorator | null = null
let panelFrameFn: PanelDecorator | null = null

export const registerPanelBackdrop = (fn: PanelDecorator): void => {
  panelBackdropFn = fn
  renderDecor()
}

export const registerPanelFrame = (fn: PanelDecorator): void => {
  panelFrameFn = fn
  renderDecor()
}

export const getPanelBackdrop = (): PanelDecorator | null => panelBackdropFn
export const getPanelFrame = (): PanelDecorator | null => panelFrameFn

/**
 * Repaints the live decoration canvas from the registered backdrop/frame
 * decorators. Cheap: no-op when nothing is mounted or registered.
 */
export const renderDecor = (): void => {
  const mainCanvas = canvasRef.current
  const decor = decorRef.current
  if (!mainCanvas || !decor) return

  if (decor.width !== mainCanvas.width || decor.height !== mainCanvas.height) {
    decor.width = mainCanvas.width
    decor.height = mainCanvas.height
  }
  const ctx = decor.getContext("2d")
  if (!ctx) return
  ctx.clearRect(0, 0, decor.width, decor.height)
  if (!panelBackdropFn && !panelFrameFn) return

  const geometry: PanelGeometry = {
    width: mainCanvas.width,
    height: mainCanvas.height,
    bleed: bleed.value,
  }
  ctx.save()
  panelBackdropFn?.(ctx, geometry)
  ctx.restore()
  ctx.save()
  panelFrameFn?.(ctx, geometry)
  ctx.restore()
}

export const brightness = signal<number>(100)
export const contrast = signal<number>(100)
export const saturation = signal<number>(100)
export const hue = signal<number>(0)
export const currentFilter = signal<Filter>("none")

export const blurRadius = signal<number>(25)
export const blurMode = signal<BlurMode>("marked")

export const sharpenAmount = signal<number>(1)
export const vignetteAmount = signal<number>(0)
export const posterizeLevels = signal<number>(4)
export const thresholdLevel = signal<number>(128)

export const cropMode = signal<boolean>(false)
export const cropGuide = signal<string | null>(null)
export const cropStart = signal<Point | null>(null)
export const cropEnd = signal<Point | null>(null)
export const cropState = signal<CropState>("inactive")
export const activeHandle = signal<ResizeHandle>(null)
export const dragOffset = signal<Point | null>(null)
export const aspectRatios = signal<Record<string, string>>({})
export const customRatioX = signal<string>("2")
export const customRatioY = signal<string>("1")

export const zoom = signal<number>(1)
export const pan = signal<Point>({ x: 0, y: 0 })
export const isPanning = signal<boolean>(false)

/** Composited document size, kept in a signal so the layout can size to it. */
export const canvasSize = signal<{ width: number; height: number }>({
  width: 800,
  height: 600,
})

export const isCanvasMounted = signal<boolean>(false)

export const bleed = signal<number>(0)

// ---------------------------------------------------------------------------
// Layers
// ---------------------------------------------------------------------------
export const layers = signal<Layer[]>([])
export const activeLayerIndex = signal<number>(0)

const createEmptyCanvas = (width: number, height: number): HTMLCanvasElement => {
  const c = document.createElement("canvas")
  c.width = width
  c.height = height
  return c
}

/** Size of a fresh, empty document (matches the default <canvas> dimensions). */
export const DEFAULT_DOC_WIDTH = 800
export const DEFAULT_DOC_HEIGHT = 600

/**
 * Start a fresh, blank document: one transparent "Background" layer at the
 * given size. Without this the editor mounts with zero layers, so the canvas is
 * blank and every tool no-ops until an image is opened — and `addLayer` falls
 * back to a 1×1 canvas, collapsing the visible canvas to a single pixel.
 */
export const newDocument = (
  width: number = DEFAULT_DOC_WIDTH,
  height: number = DEFAULT_DOC_HEIGHT,
): void => {
  for (const l of layers.value) {
    l.canvas.width = 0
    l.canvas.height = 0
  }

  layers.value = [
    {
      id: uuidv4(),
      name: "Background",
      canvas: createEmptyCanvas(width, height),
      visible: true,
      opacity: 100,
      blendMode: "normal",
      locked: false,
      offsetX: 0,
      offsetY: 0,
    },
  ]
  activeLayerIndex.value = 0
  textObjects.value = []
  selectedTextId.value = null
  clearHistory()
  compositeLayers()
  requestAnimationFrame(() => autoFit())
}

export const getActiveLayerCanvas = (): HTMLCanvasElement | null => {
  const idx = activeLayerIndex.value
  const l = layers.value[idx]
  return l?.canvas ?? null
}

export const setActiveLayer = (index: number): void => {
  if (index >= 0 && index < layers.value.length) {
    activeLayerIndex.value = index
  }
}

export const addLayer = (name?: string): void => {
  const allLayers = layers.value
  const baseCanvas =
    allLayers[0]?.canvas ?? createEmptyCanvas(DEFAULT_DOC_WIDTH, DEFAULT_DOC_HEIGHT)
  const newCanvas = createEmptyCanvas(baseCanvas.width, baseCanvas.height)

  const newLayer: Layer = {
    id: uuidv4(),
    name: name ?? `Layer ${allLayers.length + 1}`,
    canvas: newCanvas,
    visible: true,
    opacity: 100,
    blendMode: "normal",
    locked: false,
    offsetX: 0,
    offsetY: 0,
  }

  layers.value = [...allLayers, newLayer]
  activeLayerIndex.value = layers.value.length - 1
  saveStructureState()
  compositeLayers()
}

export const removeLayer = (index: number): void => {
  const allLayers = layers.value
  if (allLayers.length <= 1) return

  const removed = allLayers[index]
  removed.canvas.width = 0
  removed.canvas.height = 0

  const newLayers = allLayers.filter((_, i) => i !== index)
  layers.value = newLayers

  if (activeLayerIndex.value >= newLayers.length) {
    activeLayerIndex.value = newLayers.length - 1
  }
  saveStructureState()
  compositeLayers()
}

export const duplicateLayer = (index: number): void => {
  const allLayers = layers.value
  const src = allLayers[index]
  if (!src) return

  const newCanvas = createEmptyCanvas(src.canvas.width, src.canvas.height)
  const newCtx = newCanvas.getContext("2d")
  if (newCtx) {
    newCtx.drawImage(src.canvas, 0, 0)
  }

  const newLayer: Layer = {
    id: uuidv4(),
    name: `${src.name} copy`,
    canvas: newCanvas,
    visible: src.visible,
    opacity: src.opacity,
    blendMode: src.blendMode,
    locked: false,
    offsetX: src.offsetX,
    offsetY: src.offsetY,
  }

  const newLayers = [...allLayers]
  newLayers.splice(index + 1, 0, newLayer)
  layers.value = newLayers
  activeLayerIndex.value = index + 1
  saveStructureState()
  compositeLayers()
}

export const moveLayerUp = (index: number): void => {
  const allLayers = layers.value
  if (index >= allLayers.length - 1) return
  const newLayers = [...allLayers]
  ;[newLayers[index], newLayers[index + 1]] = [newLayers[index + 1], newLayers[index]]
  layers.value = newLayers
  activeLayerIndex.value = Math.min(index + 1, newLayers.length - 1)
  saveStructureState()
  compositeLayers()
}

export const moveLayerDown = (index: number): void => {
  const allLayers = layers.value
  if (index <= 0) return
  const newLayers = [...allLayers]
  ;[newLayers[index], newLayers[index - 1]] = [newLayers[index - 1], newLayers[index]]
  layers.value = newLayers
  activeLayerIndex.value = index - 1
  saveStructureState()
  compositeLayers()
}

export const moveLayerTo = (fromIndex: number, toIndex: number): void => {
  const allLayers = layers.value
  if (fromIndex === toIndex || fromIndex < 0 || toIndex < 0) return
  if (fromIndex >= allLayers.length || toIndex >= allLayers.length) return

  const newLayers = [...allLayers]
  const [moved] = newLayers.splice(fromIndex, 1)
  newLayers.splice(toIndex, 0, moved)
  layers.value = newLayers
  activeLayerIndex.value = toIndex
  saveStructureState()
  compositeLayers()
}

export const mergeDown = (index: number): void => {
  const allLayers = layers.value
  if (index <= 0) return

  const target = allLayers[index - 1]
  const source = allLayers[index]
  const tCtx = target.canvas.getContext("2d")
  if (!tCtx) return

  tCtx.save()
  tCtx.globalAlpha = source.opacity / 100
  tCtx.globalCompositeOperation = BLEND_MODE_MAP[source.blendMode]
  tCtx.drawImage(source.canvas, 0, 0)
  tCtx.restore()

  source.canvas.width = 0
  source.canvas.height = 0

  const newLayers = allLayers.filter((_, i) => i !== index)
  layers.value = newLayers
  activeLayerIndex.value = Math.min(index - 1, newLayers.length - 1)
  saveStructureState()
  compositeLayers()
}

export const flattenLayers = (): void => {
  const allLayers = layers.value
  if (allLayers.length <= 1) return

  const base = allLayers[0]
  const destCanvas = createEmptyCanvas(base.canvas.width, base.canvas.height)
  const dCtx = destCanvas.getContext("2d")
  if (!dCtx) return

  for (const layer of allLayers) {
    if (!layer.visible) continue
    dCtx.save()
    dCtx.globalAlpha = layer.opacity / 100
    dCtx.globalCompositeOperation = BLEND_MODE_MAP[layer.blendMode]
    dCtx.drawImage(layer.canvas, 0, 0)
    dCtx.restore()
  }

  for (const l of allLayers) {
    l.canvas.width = 0
    l.canvas.height = 0
  }

  const flatLayer: Layer = {
    id: uuidv4(),
    name: "Background",
    canvas: destCanvas,
    visible: true,
    opacity: 100,
    blendMode: "normal",
    locked: false,
    offsetX: 0,
    offsetY: 0,
  }

  layers.value = [flatLayer]
  activeLayerIndex.value = 0
  saveStructureState()
  compositeLayers()
}

export const setLayerVisibility = (index: number, visible: boolean): void => {
  const allLayers = layers.value
  if (!allLayers[index]) return
  allLayers[index].visible = visible
  layers.value = [...allLayers]
  compositeLayers()
}

export const setLayerOpacity = (index: number, opacity: number): void => {
  const allLayers = layers.value
  if (!allLayers[index]) return
  allLayers[index].opacity = Math.min(100, Math.max(0, Math.round(opacity)))
  layers.value = [...allLayers]
  saveStructureState()
  compositeLayers()
}

export const setLayerBlendMode = (index: number, blendMode: BlendMode): void => {
  const allLayers = layers.value
  if (!allLayers[index]) return
  allLayers[index].blendMode = blendMode
  layers.value = [...allLayers]
  saveStructureState()
  compositeLayers()
}

export const setLayerName = (index: number, name: string): void => {
  const allLayers = layers.value
  if (!allLayers[index]) return
  allLayers[index].name = name
  layers.value = [...allLayers]
}

export const toggleLayerLock = (index: number): void => {
  const allLayers = layers.value
  if (!allLayers[index]) return
  allLayers[index].locked = !allLayers[index].locked
  layers.value = [...allLayers]
}

export const moveMode = signal<boolean>(false)

export const setMoveMode = (on: boolean): void => {
  moveMode.value = on
}

export const setLayerOffset = (index: number, x: number, y: number): void => {
  const allLayers = layers.value
  if (!allLayers[index]) return
  allLayers[index].offsetX = x
  allLayers[index].offsetY = y
  layers.value = [...allLayers]
  compositeLayers()
}

// ---------------------------------------------------------------------------
// Compositing
// ---------------------------------------------------------------------------
export const compositeLayers = (): void => {
  const mainCanvas = canvasRef.current
  if (!mainCanvas) return
  const ctx = mainCanvas.getContext("2d")
  if (!ctx) return

  const allLayers = layers.value

  if (allLayers.length === 0) {
    mainCanvas.width = 1
    mainCanvas.height = 1
    canvasSize.value = { width: 1, height: 1 }
    return
  }

  const firstLayer = allLayers[0]
  mainCanvas.width = firstLayer.canvas.width
  mainCanvas.height = firstLayer.canvas.height
  canvasSize.value = { width: mainCanvas.width, height: mainCanvas.height }

  ctx.clearRect(0, 0, mainCanvas.width, mainCanvas.height)

  for (const layer of allLayers) {
    if (!layer.visible) continue

    ctx.save()
    ctx.globalAlpha = layer.opacity / 100
    ctx.globalCompositeOperation = BLEND_MODE_MAP[layer.blendMode]
    ctx.drawImage(layer.canvas, layer.offsetX, layer.offsetY)
    ctx.restore()
  }

  ctx.globalAlpha = 1
  ctx.globalCompositeOperation = "source-over"
  renderDecor()
}

// ---------------------------------------------------------------------------
// History (undo/redo) — per-layer pixel snapshots + structure snapshots
// ---------------------------------------------------------------------------
const MAX_HISTORY = 20

export const historyEntries = signal<HistoryEntry[]>([])
export const historyIndex = signal<number>(-1)

// Backward-compatible aliases for components reading history.length
export const history = signal<number>(0)

const captureAllLayerSnapshots = (): LayerSnapshot[] => {
  return layers.value.map((layer) => {
    const ctx = layer.canvas.getContext("2d")
    const data = ctx
      ? ctx.getImageData(0, 0, layer.canvas.width, layer.canvas.height)
      : new ImageData(1, 1)
    return {
      imageData: data,
      name: layer.name,
      visible: layer.visible,
      opacity: layer.opacity,
      blendMode: layer.blendMode,
      locked: layer.locked,
      offsetX: layer.offsetX,
      offsetY: layer.offsetY,
    }
  })
}

const restoreAllLayersFromSnapshots = (snapshots: LayerSnapshot[]): void => {
  // Dispose existing canvases
  for (const l of layers.value) {
    l.canvas.width = 0
    l.canvas.height = 0
  }

  const restored: Layer[] = snapshots.map((snap) => {
    const c = createEmptyCanvas(snap.imageData.width, snap.imageData.height)
    const ctx = c.getContext("2d")
    if (ctx) ctx.putImageData(snap.imageData, 0, 0)
    return {
      id: uuidv4(),
      name: snap.name,
      canvas: c,
      visible: snap.visible,
      opacity: snap.opacity,
      blendMode: snap.blendMode,
      locked: snap.locked,
      offsetX: snap.offsetX,
      offsetY: snap.offsetY,
    }
  })

  layers.value = restored
  compositeLayers()
}

export const saveCanvasState = (): void => {
  const allLayers = layers.value
  if (allLayers.length === 0) return

  const activeIdx = activeLayerIndex.value
  const activeLayer = allLayers[activeIdx]
  if (!activeLayer) return

  const ctx = activeLayer.canvas.getContext("2d")
  if (!ctx) return

  const data = ctx.getImageData(0, 0, activeLayer.canvas.width, activeLayer.canvas.height)

  const entry: HistoryEntry = {
    type: "pixel",
    layerId: activeLayer.id,
    imageData: data,
    activeLayerIndex: activeIdx,
  }

  const entries = historyEntries.value.slice(0, historyIndex.value + 1)
  entries.push(entry)

  if (entries.length > MAX_HISTORY) {
    entries.shift()
  }

  historyEntries.value = entries
  historyIndex.value = entries.length - 1
  history.value = entries.length
}

export const saveStructureState = (): void => {
  const allLayers = layers.value
  if (allLayers.length === 0) return

  const entry: HistoryEntry = {
    type: "structure",
    layerId: "",
    imageData: new ImageData(1, 1),
    activeLayerIndex: activeLayerIndex.value,
    layersSnapshot: captureAllLayerSnapshots(),
  }

  const entries = historyEntries.value.slice(0, historyIndex.value + 1)
  entries.push(entry)

  if (entries.length > MAX_HISTORY) {
    entries.shift()
  }

  historyEntries.value = entries
  historyIndex.value = entries.length - 1
  history.value = entries.length
}

export const undo = (): void => {
  // History holds the state *after* each action (entry 0 is the document as it
  // was created), so undo steps back one entry and restores that. Restoring the
  // current entry first made the most recent action a no-op to undo.
  if (historyIndex.value <= 0) return
  const idx = historyIndex.value - 1
  const entry = historyEntries.value[idx]
  if (!entry) return

  if (entry.type === "pixel") {
    const allLayers = layers.value
    const targetLayer = allLayers.find((l) => l.id === entry.layerId)
    if (targetLayer) {
      const ctx = targetLayer.canvas.getContext("2d")
      if (ctx) {
        ctx.putImageData(entry.imageData, 0, 0)
      }
    }
    activeLayerIndex.value = Math.min(entry.activeLayerIndex, allLayers.length - 1)
    compositeLayers()
  } else if (entry.type === "structure" && entry.layersSnapshot) {
    restoreAllLayersFromSnapshots(entry.layersSnapshot)
    activeLayerIndex.value = Math.min(entry.activeLayerIndex, layers.value.length - 1)
  }

  historyIndex.value = idx
  history.value = historyEntries.value.length
}

export const redo = (): void => {
  if (historyIndex.value >= historyEntries.value.length - 1) return
  const idx = historyIndex.value + 1
  const entry = historyEntries.value[idx]
  if (!entry) return

  if (entry.type === "pixel") {
    const allLayers = layers.value
    const targetLayer = allLayers.find((l) => l.id === entry.layerId)
    if (targetLayer) {
      const ctx = targetLayer.canvas.getContext("2d")
      if (ctx) {
        ctx.putImageData(entry.imageData, 0, 0)
      }
    }
    activeLayerIndex.value = Math.min(entry.activeLayerIndex, allLayers.length - 1)
    compositeLayers()
  } else if (entry.type === "structure" && entry.layersSnapshot) {
    restoreAllLayersFromSnapshots(entry.layersSnapshot)
    activeLayerIndex.value = Math.min(entry.activeLayerIndex, layers.value.length - 1)
  }

  historyIndex.value = idx
  history.value = historyEntries.value.length
}

export const clearHistory = (): void => {
  historyEntries.value = []
  historyIndex.value = -1
  history.value = 0
}

// ---------------------------------------------------------------------------
// File operations
// ---------------------------------------------------------------------------
export const loadImageUrl = (url: string): void => {
  const img = new Image()
  img.crossOrigin = "anonymous"
  img.onload = () => {
    const newCanvas = createEmptyCanvas(img.width, img.height)
    const ctx = newCanvas.getContext("2d")
    if (ctx) {
      ctx.drawImage(img, 0, 0)
    }

    // Dispose old layers
    for (const l of layers.value) {
      l.canvas.width = 0
      l.canvas.height = 0
    }

    const newLayer: Layer = {
      id: uuidv4(),
      name: "Background",
      canvas: newCanvas,
      visible: true,
      opacity: 100,
      blendMode: "normal",
      locked: false,
      offsetX: 0,
      offsetY: 0,
    }

    layers.value = [newLayer]
    activeLayerIndex.value = 0
    clearHistory()
    compositeLayers()
    saveCanvasState()
    autoFit()
  }
  img.onerror = () => {
    console.error("Failed to load image from URL:", url)
  }
  img.src = url
}

/**
 * Largest edge kept when ingesting a photo. Phones shoot up to 48MP and an iOS
 * canvas refuses to draw past its area limit, which is why a full-size camera
 * photo could silently render as nothing. Downscale on the way in instead.
 */
const MAX_IMAGE_EDGE = 4096

type DecodedImage = {
  source: CanvasImageSource
  width: number
  height: number
  release: () => void
}

async function decodeImage(file: File): Promise<DecodedImage> {
  // createImageBitmap applies EXIF orientation and decodes off the main thread.
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" })
    return {
      source: bitmap,
      width: bitmap.width,
      height: bitmap.height,
      release: () => bitmap.close(),
    }
  } catch {
    // Some Safari builds cannot decode HEIC through createImageBitmap; an <img>
    // is the only path that handles the iPhone's native camera format.
  }

  const url = URL.createObjectURL(file)
  const img = new Image()
  img.src = url
  try {
    await img.decode()
  } catch {
    URL.revokeObjectURL(url)
    throw new Error("Could not read that image")
  }
  return {
    source: img,
    width: img.naturalWidth,
    height: img.naturalHeight,
    release: () => URL.revokeObjectURL(url),
  }
}

export const handleFileUpload = async (file: File | undefined | null): Promise<void> => {
  if (!file) return

  let decoded: DecodedImage
  try {
    decoded = await decodeImage(file)
  } catch (e) {
    console.error("Failed to load image:", e)
    return
  }

  try {
    const scale = Math.min(1, MAX_IMAGE_EDGE / Math.max(decoded.width, decoded.height))
    const width = Math.max(1, Math.round(decoded.width * scale))
    const height = Math.max(1, Math.round(decoded.height * scale))

    const newCanvas = createEmptyCanvas(width, height)
    newCanvas.getContext("2d")?.drawImage(decoded.source, 0, 0, width, height)

    for (const l of layers.value) {
      l.canvas.width = 0
      l.canvas.height = 0
    }

    const newLayer: Layer = {
      id: uuidv4(),
      name: "Background",
      canvas: newCanvas,
      visible: true,
      opacity: 100,
      blendMode: "normal",
      locked: false,
      offsetX: 0,
      offsetY: 0,
    }

    layers.value = [newLayer]
    activeLayerIndex.value = 0
    clearHistory()
    compositeLayers()
    saveCanvasState()
    // Wait a frame so the (mobile) canvas container has its final height.
    requestAnimationFrame(() => autoFit())
  } finally {
    decoded.release()
  }
}

export const triggerFileUpload = (): void => {
  fileInputRef.current?.click()
}

export const addImageAsLayer = (url: string, position: "top" | "bottom" = "top"): void => {
  const allLayers = layers.value
  const baseWidth = allLayers[0]?.canvas.width ?? 0
  const baseHeight = allLayers[0]?.canvas.height ?? 0

  const img = new Image()
  img.crossOrigin = "anonymous"
  img.onload = () => {
    const newCanvas = createEmptyCanvas(
      baseWidth > 0 ? baseWidth : img.width,
      baseHeight > 0 ? baseHeight : img.height,
    )
    const ctx = newCanvas.getContext("2d")
    if (ctx) {
      ctx.drawImage(img, 0, 0, newCanvas.width, newCanvas.height)
    }

    const newLayer: Layer = {
      id: uuidv4(),
      name: "Image",
      canvas: newCanvas,
      visible: true,
      opacity: 100,
      blendMode: "normal",
      locked: false,
      offsetX: 0,
      offsetY: 0,
    }

    layers.value = position === "bottom" ? [newLayer, ...allLayers] : [...allLayers, newLayer]
    activeLayerIndex.value = position === "bottom" ? 0 : layers.value.length - 1
    saveStructureState()
    compositeLayers()
  }
  img.src = url
}

export const handleFileAsLayer = (file: File | undefined | null): void => {
  if (!file) return

  const allLayers = layers.value
  const baseWidth = allLayers[0]?.canvas.width ?? 0
  const baseHeight = allLayers[0]?.canvas.height ?? 0

  const reader = new FileReader()
  reader.onload = (event) => {
    const img = new Image()
    img.onload = () => {
      const newCanvas = createEmptyCanvas(
        baseWidth > 0 ? baseWidth : img.width,
        baseHeight > 0 ? baseHeight : img.height,
      )
      const ctx = newCanvas.getContext("2d")
      if (ctx) {
        ctx.drawImage(img, 0, 0, newCanvas.width, newCanvas.height)
      }

      const newLayer: Layer = {
        id: uuidv4(),
        name: file.name,
        canvas: newCanvas,
        visible: true,
        opacity: 100,
        blendMode: "normal",
        locked: false,
        offsetX: 0,
        offsetY: 0,
      }

      layers.value = [...allLayers, newLayer]
      activeLayerIndex.value = layers.value.length - 1
      saveStructureState()
      compositeLayers()
    }
    img.src = event.target?.result as string
  }
  reader.readAsDataURL(file)
}

const bakeTextToCanvas = async (target: HTMLCanvasElement, scale: number): Promise<void> => {
  if (!textBakerFn) return
  const ctx = target.getContext("2d")
  if (!ctx) return

  for (const box of textObjects.value) {
    if (!box.html && !box.text) continue
    const rendered = await textBakerFn(box, scale)
    if (!rendered) continue
    ctx.save()
    if (box.rotation) {
      ctx.translate(box.x * scale, box.y * scale)
      ctx.rotate((box.rotation * Math.PI) / 180)
      ctx.drawImage(rendered, 0, 0)
    } else {
      ctx.drawImage(rendered, box.x * scale, box.y * scale)
    }
    ctx.restore()
  }
}

/**
 * Renders the current composite plus baked text boxes at `scale` to a fresh
 * canvas. Used for export (preview/print) without mutating the working layers.
 */
export const renderPrintCanvas = async (scale = 1): Promise<HTMLCanvasElement | null> => {
  const mainCanvas = canvasRef.current
  if (!mainCanvas) return null

  const out = createEmptyCanvas(
    Math.max(1, Math.round(mainCanvas.width * scale)),
    Math.max(1, Math.round(mainCanvas.height * scale)),
  )
  const ctx = out.getContext("2d")
  if (!ctx) return null

  ctx.imageSmoothingEnabled = true
  ctx.imageSmoothingQuality = "high"
  ctx.drawImage(mainCanvas, 0, 0, out.width, out.height)

  // Panel decoration: texture under the text, frame over it — matching the
  // live decor canvas order (text overlay sits above the decor surface).
  const geometry: PanelGeometry = {
    width: mainCanvas.width,
    height: mainCanvas.height,
    bleed: bleed.value,
  }
  const scaled = (fn: PanelDecorator) => {
    ctx.save()
    ctx.scale(scale, scale)
    fn(ctx, geometry)
    ctx.restore()
  }

  if (panelBackdropFn) scaled(panelBackdropFn)
  await bakeTextToCanvas(out, scale)
  if (panelFrameFn) scaled(panelFrameFn)
  return out
}

export const exportImage = async (
  format = "png",
  quality = 0.92,
  scale = 1,
): Promise<Blob | null> => {
  const canvas = await renderPrintCanvas(scale)
  if (!canvas) return null
  return new Promise((resolve) =>
    canvas.toBlob((b) => resolve(b ?? null), `image/${format}`, quality),
  )
}

export const downloadImage = async (format = "png", quality = 0.92, scale = 1): Promise<void> => {
  const blob = await exportImage(format, quality, scale)
  if (!blob) return
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  const extension = format === "jpeg" ? "jpg" : format
  link.download = `wimp-export-${Date.now()}.${extension}`
  link.href = url
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export const setDocumentSize = (width: number, height: number): void => {
  const allLayers = layers.value
  if (allLayers.length === 0) return

  for (const layer of allLayers) {
    const old = layer.canvas
    const c = createEmptyCanvas(width, height)
    const ctx = c.getContext("2d")
    if (ctx) {
      ctx.drawImage(old, 0, 0, width, height)
    }
    old.width = 0
    old.height = 0
    layer.canvas = c
  }

  layers.value = [...allLayers]
  saveStructureState()
  compositeLayers()
  autoFit()
}

export const serializeProject = async (): Promise<ProjectData | null> => {
  const mainCanvas = canvasRef.current
  if (!mainCanvas) return null

  const layerJSONs: LayerJSON[] = layers.value.map((layer) => ({
    id: layer.id,
    name: layer.name,
    imageDataURL: layer.canvas.toDataURL("image/png"),
    width: layer.canvas.width,
    height: layer.canvas.height,
    visible: layer.visible,
    opacity: layer.opacity,
    blendMode: layer.blendMode,
    locked: layer.locked,
    offsetX: layer.offsetX,
    offsetY: layer.offsetY,
  }))

  const textBoxes: TextBoxJSON[] = textObjects.value.map((t) => ({
    id: t.id,
    text: t.text,
    x: t.x,
    y: t.y,
    fontSize: t.fontSize,
    fontFamily: t.fontFamily,
    color: t.color,
    content: t.content,
    html: t.html,
    width: t.width,
    height: t.height,
    textAlign: t.textAlign,
    lineHeight: t.lineHeight,
    rotation: t.rotation,
  }))

  return {
    version: 2,
    width: mainCanvas.width,
    height: mainCanvas.height,
    bleed: bleed.value || undefined,
    layers: layerJSONs,
    textBoxes,
  }
}

const canvasFromDataURL = (
  url: string,
  width: number,
  height: number,
): Promise<HTMLCanvasElement> =>
  new Promise((resolve) => {
    const img = new Image()
    img.onload = () => {
      const c = createEmptyCanvas(width, height)
      const ctx = c.getContext("2d")
      if (ctx) ctx.drawImage(img, 0, 0, width, height)
      resolve(c)
    }
    img.onerror = () => resolve(createEmptyCanvas(width, height))
    img.src = url
  })

const SUPPORTED_VERSIONS = [1, 2]

export const loadProject = async (data: ProjectData): Promise<void> => {
  if (!SUPPORTED_VERSIONS.includes(data.version)) {
    throw new Error(
      `Unsupported project version: ${data.version}. Supported versions: ${SUPPORTED_VERSIONS.join(", ")}.`,
    )
  }

  for (const l of layers.value) {
    l.canvas.width = 0
    l.canvas.height = 0
  }

  const restored: Layer[] = []
  for (const lj of data.layers) {
    const canvas = await canvasFromDataURL(lj.imageDataURL, lj.width, lj.height)
    restored.push({
      id: lj.id,
      name: lj.name,
      canvas,
      visible: lj.visible,
      opacity: lj.opacity,
      blendMode: lj.blendMode,
      locked: lj.locked,
      offsetX: lj.offsetX,
      offsetY: lj.offsetY,
    })
  }

  if (restored.length === 0) {
    restored.push({
      id: uuidv4(),
      name: "Background",
      canvas: createEmptyCanvas(data.width, data.height),
      visible: true,
      opacity: 100,
      blendMode: "normal",
      locked: false,
      offsetX: 0,
      offsetY: 0,
    })
  }

  layers.value = restored
  activeLayerIndex.value = 0
  textObjects.value = (data.textBoxes ?? []).map((t) => ({ ...t }))
  bleed.value = data.bleed ?? 0
  clearHistory()
  compositeLayers()
  requestAnimationFrame(() => autoFit())
}

export const autoFit = (): void => {
  const canvas = canvasRef.current
  const container = containerRef.current
  if (!canvas || !container) return

  const canvasWidth = canvas.width
  const canvasHeight = canvas.height
  if (canvasWidth === 0 || canvasHeight === 0) return

  const padding = 64
  const containerWidth = Math.max(container.clientWidth - padding, 100)
  const containerHeight = Math.max(container.clientHeight - padding, 100)

  const scaleX = containerWidth / canvasWidth
  const scaleY = containerHeight / canvasHeight

  const newZoom = Math.min(scaleX, scaleY, 0.95)

  zoom.value = newZoom
  pan.value = { x: 0, y: 0 }
}

export const fitToScreen = (): void => {
  autoFit()
}

// ---------------------------------------------------------------------------
// Actions (existing, unchanged)
// ---------------------------------------------------------------------------
export const setIsCanvasMounted = (mounted: boolean): void => {
  isCanvasMounted.value = mounted
}

export const setCurrentTool = (tool: Tool): void => {
  currentTool.value = tool
}

export const setDrawingColor = (color: string): void => {
  drawingColor.value = color
}
export const setBrushSize = (size: number): void => {
  brushSize.value = size
}
export const setFontFamily = (family: string): void => {
  fontFamily.value = family
}

export const addTextObject = (obj: TextObject): void => {
  textObjects.value = [...textObjects.value, obj]
  selectedTextId.value = obj.id
}
export const updateTextObject = (id: string, updates: Partial<TextObject>): void => {
  textObjects.value = textObjects.value.map((obj) => (obj.id === id ? { ...obj, ...updates } : obj))
}
export const removeTextObject = (id: string): void => {
  textObjects.value = textObjects.value.filter((obj) => obj.id !== id)
  if (selectedTextId.value === id) selectedTextId.value = null
}
export const setSelectedTextId = (id: string | null): void => {
  selectedTextId.value = id
}
export const setIsMovingText = (moving: boolean): void => {
  isMovingText.value = moving
}
export const setIsEditingText = (editing: boolean): void => {
  isEditingText.value = editing
}
export const setTextDragOffset = (offset: Point): void => {
  textDragOffset.value = offset
}
export const clearTextObjects = (): void => {
  textObjects.value = []
  selectedTextId.value = null
}

export const setBrightness = (value: number): void => {
  brightness.value = value
}
export const setContrast = (value: number): void => {
  contrast.value = value
}
export const setSaturation = (value: number): void => {
  saturation.value = value
}
export const setHue = (value: number): void => {
  hue.value = value
}
export const setCurrentFilter = (filter: Filter): void => {
  currentFilter.value = filter
}

export const setBlurRadius = (radius: number): void => {
  blurRadius.value = radius
}
export const setBlurMode = (mode: BlurMode): void => {
  blurMode.value = mode
}

export const setSharpenAmount = (amount: number): void => {
  sharpenAmount.value = amount
}
export const setVignetteAmount = (amount: number): void => {
  vignetteAmount.value = amount
}
export const setPosterizeLevels = (levels: number): void => {
  posterizeLevels.value = levels
}
export const setThresholdLevel = (level: number): void => {
  thresholdLevel.value = level
}

export const setCropMode = (mode: boolean): void => {
  cropMode.value = mode
}
export const setCropGuide = (guide: string | null): void => {
  cropGuide.value = guide
}
export const setCropStart = (point: Point | null): void => {
  cropStart.value = point
}
export const setCropEnd = (point: Point | null): void => {
  cropEnd.value = point
}
export const setCropState = (state: CropState): void => {
  cropState.value = state
}
export const setActiveHandle = (handle: ResizeHandle): void => {
  activeHandle.value = handle
}
export const setDragOffset = (offset: Point | null): void => {
  dragOffset.value = offset
}
export const setAspectRatio = (key: string, value: string): void => {
  aspectRatios.value = { ...aspectRatios.value, [key]: value }
}
export const setCustomRatioX = (value: string): void => {
  customRatioX.value = value
}
export const setCustomRatioY = (value: string): void => {
  customRatioY.value = value
}
export const resetCrop = (): void => {
  cropMode.value = false
  cropGuide.value = null
  cropStart.value = null
  cropEnd.value = null
  cropState.value = "inactive"
  activeHandle.value = null
  dragOffset.value = null
}

export const setZoom = (value: number): void => {
  zoom.value = clampZoom(value)
}
export const setPan = (next: Point): void => {
  pan.value = next
}
export const setIsPanning = (panning: boolean): void => {
  isPanning.value = panning
}

export const zoomIn = (): void => {
  zoom.value = clampZoom(zoom.value * 1.25)
}
export const zoomOut = (): void => {
  zoom.value = clampZoom(zoom.value / 1.25)
}
export const resetZoom = (): void => {
  zoom.value = 1
  pan.value = { x: 0, y: 0 }
}

// ---------------------------------------------------------------------------
// Viewport interaction: wheel zoom/pan, touch pinch/pan, mouse drag pan
// ---------------------------------------------------------------------------
let lastMouse = { x: 0, y: 0 }
let lastTouch = { x: 0, y: 0, distance: 0 }

const stopDrag = (): void => {
  if (!isPanning.value) return
  isPanning.value = false
  window.removeEventListener("mousemove", handlePanMove)
  window.removeEventListener("mouseup", stopDrag)
}

export const handleWheel = (e: WheelEvent): void => {
  e.preventDefault()
  if (e.ctrlKey || e.metaKey) {
    const delta = e.deltaY > 0 ? 0.9 : 1.1
    zoom.value = clampZoom(zoom.value * delta)
  } else {
    const dx = e.shiftKey ? e.deltaY : e.deltaX
    pan.value = { x: pan.value.x - dx, y: pan.value.y - e.deltaY }
  }
}

export const handlePanStart = (e: MouseEvent): void => {
  if (e.button !== 0 && e.button !== 1) return
  e.preventDefault()
  isPanning.value = true
  lastMouse = { x: e.clientX, y: e.clientY }
  window.addEventListener("mousemove", handlePanMove)
  window.addEventListener("mouseup", stopDrag)
}

export const handlePanMove = (e: MouseEvent): void => {
  if (!isPanning.value) return
  const dx = e.clientX - lastMouse.x
  const dy = e.clientY - lastMouse.y
  pan.value = { x: pan.value.x + dx, y: pan.value.y + dy }
  lastMouse = { x: e.clientX, y: e.clientY }
}

export const handleTouchStart = (e: TouchEvent): void => {
  if (e.touches.length === 2) {
    e.preventDefault()
    const dx = e.touches[0].clientX - e.touches[1].clientX
    const dy = e.touches[0].clientY - e.touches[1].clientY
    lastTouch = {
      x: (e.touches[0].clientX + e.touches[1].clientX) / 2,
      y: (e.touches[0].clientY + e.touches[1].clientY) / 2,
      distance: Math.sqrt(dx * dx + dy * dy),
    }
  } else if (e.touches.length === 1) {
    isPanning.value = true
    lastTouch = { x: e.touches[0].clientX, y: e.touches[0].clientY, distance: 0 }
  }
}

export const handleTouchMove = (e: TouchEvent): void => {
  if (e.touches.length === 2 && lastTouch.distance > 0) {
    e.preventDefault()
    const dx = e.touches[0].clientX - e.touches[1].clientX
    const dy = e.touches[0].clientY - e.touches[1].clientY
    const newDistance = Math.sqrt(dx * dx + dy * dy)
    const scale = newDistance / lastTouch.distance
    zoom.value = clampZoom(zoom.value * scale)
    lastTouch.distance = newDistance
  } else if (e.touches.length === 1 && isPanning.value) {
    e.preventDefault()
    const dx = e.touches[0].clientX - lastTouch.x
    const dy = e.touches[0].clientY - lastTouch.y
    pan.value = { x: pan.value.x + dx, y: pan.value.y + dy }
    lastTouch = { x: e.touches[0].clientX, y: e.touches[0].clientY, distance: 0 }
  }
}

export const handleTouchEnd = (): void => {
  isPanning.value = false
  lastTouch.distance = 0
}

let viewportElement: HTMLElement | null = null

export const attachViewportEvents = (element: HTMLElement | null): void => {
  if (viewportElement === element) return
  if (viewportElement) {
    viewportElement.removeEventListener("wheel", handleWheel)
    viewportElement.removeEventListener("touchstart", handleTouchStart)
    viewportElement.removeEventListener("touchmove", handleTouchMove)
    viewportElement.removeEventListener("touchend", handleTouchEnd)
    viewportElement.removeEventListener("mousedown", handlePanStart)
  }
  viewportElement = element
  if (element) {
    element.addEventListener("wheel", handleWheel, { passive: false })
    element.addEventListener("touchstart", handleTouchStart, { passive: false })
    element.addEventListener("touchmove", handleTouchMove, { passive: false })
    element.addEventListener("touchend", handleTouchEnd)
    element.addEventListener("mousedown", handlePanStart)
  }
}
