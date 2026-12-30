export interface ImageData {
  width: number
  height: number
  data: Uint8ClampedArray
}

export interface CanvasOperation {
  id: string
  type: CanvasOperationType
  data: CanvasOperationData
}

export type CanvasOperationType =
  | "load-image"
  | "apply-filter"
  | "apply-blur"
  | "apply-crop"
  | "apply-rotate"
  | "apply-flip"
  | "apply-draw"
  | "get-image-data"
  | "export-image"

export interface CanvasOperationData {
  imageUrl?: string
  imageBlob?: ArrayBuffer
  filter?: FilterType
  blurRadius?: number
  cropRect?: { x: number; y: number; width: number; height: number }
  rotation?: number
  flipHorizontal?: boolean
  flipVertical?: boolean
  drawData?: DrawData
  exportFormat?: "png" | "jpeg" | "webp"
  exportQuality?: number
}

export type FilterType =
  | "none"
  | "grayscale"
  | "sepia"
  | "invert"
  | "brightness"
  | "contrast"
  | "saturate"
  | "hue-rotate"

export interface DrawData {
  tool: "pencil" | "eraser"
  color: string
  size: number
  points: Array<{ x: number; y: number }>
}

export interface CanvasResult {
  id: string
  success: boolean
  imageData?: ImageData
  imageBlob?: Blob
  imageUrl?: string
  error?: string
}

export interface DriveFile {
  id: string
  name: string
  mimeType: string
  modifiedTime: string
  thumbnailLink?: string
}

export interface DriveFolder {
  id: string
  name: string
}

export type MessageTarget = "background" | "offscreen" | "popup" | "content"

export interface ExtensionMessage {
  target: MessageTarget
  type: string
  payload?: unknown
}

export interface CanvasMessage {
  target: "offscreen"
  operation: CanvasOperation
}

export interface DriveMessage {
  action: "authorize" | "list-files" | "open-file" | "save-file" | "create-file"
  data?: unknown
}
