export type CropState = "inactive" | "creating" | "set" | "moving" | "resizing"
export type ResizeHandle = "nw" | "ne" | "sw" | "se" | null
export type Filter = "none" | "grayscale" | "sepia" | "vintage"
export type BlurMode = "marked" | "unmarked"
export type Tool = "pencil" | "eraser" | "blur" | "text" | "crop" | "eyedropper"

export type TextAlign = "left" | "center" | "right"

export interface TextObject {
  id: string
  text: string
  x: number
  y: number
  fontSize: number
  fontFamily: string
  color: string
  /** Opaque host content (e.g. TipTap JSON). Wimp never interprets this. */
  content?: unknown
  /** Cached rendered HTML for overlay display, produced by a registered text renderer. */
  html?: string
  /** Wrapping box width/height in canvas pixels. */
  width?: number
  height?: number
  textAlign?: TextAlign
  lineHeight?: number
  /** Rotation in degrees, clockwise, around (x, y). */
  rotation?: number
}

export interface Point {
  x: number
  y: number
}

export interface CropRect {
  x: number
  y: number
  width: number
  height: number
}

export type BlendMode =
  | "normal"
  | "multiply"
  | "screen"
  | "overlay"
  | "darken"
  | "lighten"
  | "color-dodge"
  | "color-burn"
  | "hard-light"
  | "soft-light"
  | "difference"
  | "exclusion"
  | "hue"
  | "saturation"
  | "color"
  | "luminosity"

export interface Layer {
  id: string
  name: string
  canvas: HTMLCanvasElement
  visible: boolean
  opacity: number
  blendMode: BlendMode
  locked: boolean
  offsetX: number
  offsetY: number
}

export interface HistoryEntry {
  type: "pixel" | "structure"
  layerId: string
  imageData: ImageData
  activeLayerIndex: number
  layersSnapshot?: LayerSnapshot[]
}

export interface LayerSnapshot {
  imageData: ImageData
  name: string
  visible: boolean
  opacity: number
  blendMode: BlendMode
  locked: boolean
  offsetX: number
  offsetY: number
}

export interface LayerJSON {
  id: string
  name: string
  imageDataURL: string
  width: number
  height: number
  visible: boolean
  opacity: number
  blendMode: BlendMode
  locked: boolean
  offsetX: number
  offsetY: number
}

export interface TextBoxJSON {
  id: string
  text: string
  x: number
  y: number
  fontSize: number
  fontFamily: string
  color: string
  content?: unknown
  html?: string
  width?: number
  height?: number
  textAlign?: TextAlign
  lineHeight?: number
  rotation?: number
}

export interface ProjectData {
  version: number
  width: number
  height: number
  bleed?: number
  layers: LayerJSON[]
  textBoxes: TextBoxJSON[]
}

/**
 * Host-supplied renderer: returns the HTML string used to display a text box
 * in the overlay (positioned/transformed by wimp). Return null to fall back to
 * plain `text`.
 */
export type TextRenderer = (box: TextObject) => string | null

/**
 * Host-supplied baker: renders a text box to an offscreen canvas at `scale`.
 * The canvas should be sized to the box and drawn starting at (0, 0); wimp
 * applies position/rotation. Return null to skip baking.
 */
export type TextBaker = (box: TextObject, scale: number) => Promise<HTMLCanvasElement | null>

/** Document geometry handed to panel decorators, in canvas pixels. */
export interface PanelGeometry {
  width: number
  height: number
  bleed: number
}

/**
 * Host-supplied panel decoration (paper texture, border frame). `backdrop` is
 * drawn over the composited layers and under baked text; `frame` is drawn over
 * everything. Called for both the live decor canvas and the print export, so
 * keep it deterministic.
 */
export type PanelDecorator = (ctx: CanvasRenderingContext2D, geometry: PanelGeometry) => void
