import { removeBackground } from "@imgly/background-removal"

/** Client-side background removal (ONNX/WASM) — runs in the browser, costs $0. */
export async function removeBackgroundBlob(input: Blob): Promise<Blob> {
  return removeBackground(input)
}
