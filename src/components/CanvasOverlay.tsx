import { Fragment, render } from "preact"
import { useRef } from "preact/hooks"
import { useSignal, useSignalEffect } from "@preact/signals"
import type { ComponentChildren, FunctionComponent } from "preact"
import { overlayRef, isCanvasMounted } from "../store/canvasStore"

/**
 * Renders children into the canvas overlay element (which carries the
 * pan/zoom transform), using a preact render-based portal.
 */
export const CanvasOverlay: FunctionComponent<{ children: ComponentChildren }> = ({ children }) => {
  const container = overlayRef.current
  if (!container || !isCanvasMounted.value) return null

  return <Portal container={container}>{children}</Portal>
}

function Portal({ container, children }: { container: Element; children: ComponentChildren }) {
  const hostRef = useRef<HTMLDivElement | null>(null)
  if (!hostRef.current) {
    hostRef.current = document.createElement("div")
    hostRef.current.className = "absolute inset-0 pointer-events-none"
  }
  const host = hostRef.current
  const content = useSignal<ComponentChildren>(children)
  content.value = children

  useSignalEffect(() => {
    const current = content.value
    container.appendChild(host)
    queueMicrotask(() => render(<Fragment>{current}</Fragment>, host))
    return () => {
      queueMicrotask(() => render(null, host))
      host.remove()
    }
  })

  return null
}
