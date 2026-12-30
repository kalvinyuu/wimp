# wimp — Web-based Image Manipulation Program

Wimp is an open-source, free-to-use image editor library built for the web. It has solid touch support, is actively maintained, and is designed to be dropped into any Preact or React project.

Built with **Preact**, HTML5 Canvas, and **Preact Signals** for reactive state management.

## Features

- **Layers:** Full layer system with add/remove/duplicate/reorder, visibility toggles, opacity, 16 blend modes, layer locking, merge down, and flatten. Each layer is an independent offscreen canvas composited in real time.
- **Layer Positioning:** Move layers freely around the canvas via a drag-based Move tool with bounding-box overlay.
- **Drag-to-Reorder:** Drag layer rows in the panel to reorder the stack.
- **Drawing Tools:** Pencil, eraser, and text tool — all target the active layer. Text appears as floating HTML overlays and bakes to the active layer on commit.
- **Eyedropper:** Sample pixel colors directly from the composited canvas to set the drawing color.
- **Crop Tools:** Crop images with aspect ratio guides (1:1, 4:3, 16:9, 3:2, freeform, custom). Crop applies to all layers simultaneously.
- **Transform Tools:** Rotate (90°/180°) and flip (horizontal/vertical) on the active layer.
- **Adjustments:** Brightness, contrast, saturation, and hue shift with live preview on the active layer.
- **Filters — Presets:** Grayscale, sepia, and vintage applied via CSS filter strings.
- **Filters — Pixel Effects:** Invert, sharpen (3×3 convolution kernel), vignette (radial gradient), posterize, and threshold — all with adjustable parameters.
- **Secure Blur:** Mark areas to blur or keep clear; applies localized blur to the active layer.
- **File Operations:** Open images, load images as new layers, resize canvas, and export in PNG/JPEG/WebP/AVIF with quality and scale controls.
- **Undo/Redo:** Per-layer pixel snapshots for drawing operations, full structure snapshots for layer add/remove/reorder/blend changes. Capped at 20 states.
- **Zoom & Pan:** Navigate large images with wheel zoom (Ctrl+wheel), pinch zoom, and drag panning.
- **Touch Support:** Fully functional on mobile and tablet devices.

## Architecture

- **Preact** — UI framework (aliased via `preact/compat`, no React at runtime)
- **Preact Signals** — Reactive state management with fine-grained re-renders
- **HTML5 Canvas** — Offscreen canvases per layer, composited to a single visible canvas

### Store Structure

The signal store (`src/store/canvasStore.ts`) manages all application state:

- **Layer State:** Array of layers, active layer index, per-layer visibility/opacity/blend/lock/offset
- **Move Mode:** Toggle for repositioning layers on the canvas
- **Tool State:** Current tool selection (pencil, eraser, text, blur, crop, eyedropper)
- **Drawing Settings:** Color, brush size, font family
- **Text Objects:** Floating HTML text overlays (per-layer aware on bake)
- **Adjustments:** Brightness, contrast, saturation, hue
- **Filter Effects:** Sharpen amount, vignette amount, posterize levels, threshold level
- **Blur Settings:** Radius and mode (marked/unmarked)
- **Crop State:** Crop mode, selection, aspect ratios, custom ratio inputs
- **Zoom/Pan:** Viewport transformations
- **History:** Undo/redo stack — pixel entries (single layer save) and structure entries (full layer stack save), limited to 20 states
- **File Operations:** File upload, layer import, export with format/quality/scale

Components read and write signals directly (e.g. `currentTool.value`, `setCurrentTool("pencil")`), triggering precise re-renders only in the components that consume them.

## Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/shopg41/wimp.git
   ```
2. **Install dependencies:**
   ```bash
   bun install
   ```
3. **Start the development server:**
   ```bash
   bun run dev
   ```

## Installation

```bash
npm install @shopg41/wimp preact @preact/signals
bun add @shopg41/wimp preact @preact/signals
yarn add @shopg41/wimp preact @preact/signals
```

## Using as a Library

Import the `Wimp` component and the stylesheet:

```jsx
import { render } from "preact"
import { Wimp } from "@shopg41/wimp"
import "@shopg41/wimp/style.css"

function App() {
  return (
    <div style={{ height: "100vh" }}>
      <Wimp />
    </div>
  )
}

render(<App />, document.getElementById("root"))
```

Optionally provide an initial image URL:

```jsx
<Wimp initialImageUrl="https://example.com/photo.jpg" />
```

### Accessing the Store

State is exposed as Preact signals. Read `.value` to subscribe, call actions to update:

```tsx
import { currentTool, zoom, layers, activeLayerIndex, setCurrentTool } from "@shopg41/wimp"

const tool = currentTool.value
const zoomLevel = zoom.value
const layerCount = layers.value.length
const activeIdx = activeLayerIndex.value

setCurrentTool("pencil")
```

## Performance Benchmarks

Benchmarks run with Bun on an M2 MacBook.

### Canvas Scaling

| Image Size        | Scale 0.5x | Scale 1.0x | Scale 1.5x | Scale 2.0x |
| ----------------- | ---------- | ---------- | ---------- | ---------- |
| Small (640×480)   | 1.38ms     | 3.81ms     | 8.37ms     | 14.52ms    |
| Medium (1280×720) | 2.70ms     | 10.71ms    | 24.99ms    | 43.86ms    |
| Large (1920×1080) | 6.19ms     | 24.14ms    | 55.05ms    | 99.00ms    |
| 4K (3840×2160)    | 24.55ms    | 98.24ms    | 227.44ms   | 415.45ms   |

### Blur Processing

| Image Size          | Radius 10px | Radius 25px | Radius 50px |
| ------------------- | ----------- | ----------- | ----------- |
| Medium (400×300)    | 21ms        | 88ms        | 373ms       |
| Large (800×600)     | 59ms        | 349ms       | 1493ms      |
| Full HD (1920×1080) | 192ms       | 1138ms      | 4886ms      |

### Cropping

| Image Size        | Crop 25% | Crop 50% | Crop 75% |
| ----------------- | -------- | -------- | -------- |
| Small (640×480)   | 3.63ms   | 6.30ms   | 11.31ms  |
| Medium (1280×720) | 10.41ms  | 20.41ms  | 33.40ms  |
| Large (1920×1080) | 21.64ms  | 41.22ms  | 76.98ms  |
| 4K (3840×2160)    | 86.82ms  | 167.40ms | 324.76ms |

### History

| Image Size        | Save State | Undo    |
| ----------------- | ---------- | ------- |
| Small (640×480)   | 16.75ms    | 2.73ms  |
| Medium (1280×720) | 49.97ms    | 7.50ms  |
| Large (1920×1080) | 112.69ms   | 18.21ms |
| 4K (3840×2160)    | 430.22ms   | 74.84ms |

### File Decoding

| Image Size        | JPEG Read | PNG Read |
| ----------------- | --------- | -------- |
| Small (640×480)   | 0.034ms   | 0.210ms  |
| Medium (1280×720) | 0.302ms   | 0.841ms  |
| Large (1920×1080) | 0.047ms   | 1.172ms  |
| 4K (3840×2160)    | 0.397ms   | 7.044ms  |

## Running Benchmarks

```bash
bun run benchmarks/performance-test.ts
bun run benchmarks/decode-performance.ts
bun run test                    # browser smoke test
```

## API Reference

### Types

```tsx
import type {
  Tool, // "pencil" | "eraser" | "blur" | "text" | "crop" | "eyedropper"
  CropState, // "inactive" | "creating" | "set" | "moving" | "resizing"
  ResizeHandle, // "nw" | "ne" | "sw" | "se" | null
  Filter, // "none" | "grayscale" | "sepia" | "vintage"
  BlurMode, // "marked" | "unmarked"
  BlendMode, // "normal" | "multiply" | "screen" | "overlay" | "darken" | "lighten" | …
  Layer,
  LayerSnapshot,
  HistoryEntry,
  TextObject,
  Point,
  CropRect,
} from "@shopg41/wimp"
```

### Signals (Read)

```tsx
import {
  currentTool,
  drawingColor,
  brushSize,
  fontFamily,
  textObjects,
  selectedTextId,
  isMovingText,
  textDragOffset,
  brightness,
  contrast,
  saturation,
  hue,
  currentFilter,
  sharpenAmount,
  vignetteAmount,
  posterizeLevels,
  thresholdLevel,
  blurRadius,
  blurMode,
  cropMode,
  cropGuide,
  cropStart,
  cropEnd,
  cropState,
  activeHandle,
  dragOffset,
  layers,
  activeLayerIndex,
  moveMode,
  zoom,
  pan,
  isPanning,
  historyEntries,
  historyIndex,
  isCanvasMounted,
} from "@shopg41/wimp"
```

### Actions

```tsx
import {
  // Tool
  setCurrentTool,

  // Drawing
  setDrawingColor,
  setBrushSize,
  setFontFamily,

  // Text
  addTextObject,
  updateTextObject,
  removeTextObject,
  setSelectedTextId,
  setIsMovingText,
  setTextDragOffset,
  clearTextObjects,

  // Adjustments
  setBrightness,
  setContrast,
  setSaturation,
  setHue,

  // Filters
  setCurrentFilter,
  setSharpenAmount,
  setVignetteAmount,
  setPosterizeLevels,
  setThresholdLevel,

  // Blur
  setBlurRadius,
  setBlurMode,

  // Crop
  setCropMode,
  setCropGuide,
  setCropStart,
  setCropEnd,
  setCropState,
  setActiveHandle,
  setDragOffset,
  resetCrop,

  // Layers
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
  setMoveMode,
  setLayerOffset,
  getActiveLayerCanvas,
  compositeLayers,

  // File
  loadImageUrl,
  handleFileUpload,
  handleFileAsLayer,
  addImageAsLayer,
  triggerFileUpload,
  exportImage,

  // History
  saveCanvasState,
  saveStructureState,
  undo,
  redo,
  clearHistory,

  // Viewport
  setZoom,
  setPan,
  zoomIn,
  zoomOut,
  resetZoom,
  autoFit,
  fitToScreen,
} from "@shopg41/wimp"
```

### Subscribing to Changes

```tsx
import { effect } from "@preact/signals"
import { currentTool, layers } from "@shopg41/wimp"

effect(() => {
  console.log("Tool:", currentTool.value, "Layers:", layers.value.length)
})
```

## License

MIT — see [LICENSE](LICENSE).
