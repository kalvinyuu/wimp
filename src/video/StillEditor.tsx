import { useSignal, useSignalEffect } from "@preact/signals"
import type { FunctionComponent } from "preact"
// The only file in src/video that reaches into the image editor. Everything else
// in this directory stays on the video side of the boundary.
import Wimp from "../Wimp"
import { exportImage } from "../store/canvasStore"

interface StillEditorProps {
  png: Blob
  onDone: (png: Blob) => void
  onCancel: () => void
}

/**
 * Draw and write on a still using wimp itself: the whole editor is mounted over
 * the page, and "Use image" bakes the document back to PNG.
 */
export const StillEditor: FunctionComponent<StillEditorProps> = ({ png, onDone, onCancel }) => {
  const url = useSignal("")
  const saving = useSignal(false)

  useSignalEffect(() => {
    const objectUrl = URL.createObjectURL(png)
    url.value = objectUrl
    return () => URL.revokeObjectURL(objectUrl)
  })

  const save = async () => {
    saving.value = true
    try {
      // renderPrintCanvas() behind exportImage bakes text overlays and the live
      // filter preview, which compositeLayers() alone would miss.
      const blob = await exportImage("png", 1, 1)
      if (blob) onDone(blob)
    } finally {
      saving.value = false
    }
  }

  return (
    <div className="fixed inset-0 z-40 overflow-hidden bg-[var(--wimp-bg)]">
      {url.value && <Wimp initialImageUrl={url.value} />}

      <div className="fixed bottom-4 left-1/2 z-[100] flex -translate-x-1/2 items-center gap-2 rounded-[12px] border border-[var(--wimp-border-strong)] bg-[var(--wimp-surface)] p-2">
        <button onClick={onCancel} className="btn-premium btn-premium-secondary">
          Cancel
        </button>
        <button
          onClick={save}
          disabled={saving.value}
          className="btn-premium btn-premium-primary disabled:opacity-40"
        >
          {saving.value ? "Saving…" : "Use image"}
        </button>
      </div>
    </div>
  )
}
