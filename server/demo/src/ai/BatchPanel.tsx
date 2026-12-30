import { useSignal } from "@preact/signals"
import { convert, resize } from "@shopg41/wimp/api"
import type { Asset } from "../cloud/api"
import { imageSize, uploadAssetApi } from "../cloud/api"
import { removeBackgroundBlob } from "./background-removal"

type Format = "keep" | "webp" | "jpeg" | "png"

type RowStatus = "pending" | "working" | "done" | "error"

interface Row {
  name: string
  status: RowStatus
  message?: string
}

interface BatchPanelProps {
  onUploaded: (asset: Asset) => void
}

export function BatchPanel({ onUploaded }: BatchPanelProps) {
  const files = useSignal<File[]>([])
  const maxWidth = useSignal(0)
  const format = useSignal<Format>("keep")
  const quality = useSignal(85)
  const removeBg = useSignal(false)
  const rows = useSignal<Row[]>([])
  const busy = useSignal(false)
  const error = useSignal<string | null>(null)

  const setRow = (index: number, patch: Partial<Row>) =>
    (rows.value = rows.value.map((row, i) => (i === index ? { ...row, ...patch } : row)))

  const process = async () => {
    if (!files.value.length) return
    busy.value = true
    error.value = null
    rows.value = files.value.map((f) => ({ name: f.name, status: "pending" }))

    for (let i = 0; i < files.value.length; i++) {
      const file = files.value[i]
      setRow(i, { status: "working" })
      try {
        let blob: Blob = file
        if (removeBg.value) blob = await removeBackgroundBlob(blob)

        const size = await imageSize(blob)
        if (maxWidth.value > 0 && size.width > maxWidth.value) {
          const height = Math.round((size.height * maxWidth.value) / size.width)
          blob = await resize(blob, { width: maxWidth.value, height })
        }
        if (format.value !== "keep") {
          blob = await convert(blob, { format: format.value, quality: quality.value / 100 })
        }

        const outSize = await imageSize(blob)
        const { asset } = await uploadAssetApi(blob, {
          name: file.name,
          width: outSize.width,
          height: outSize.height,
        })
        onUploaded(asset)
        setRow(i, { status: "done" })
      } catch (err) {
        setRow(i, { status: "error", message: (err as Error).message })
      }
    }
    busy.value = false
  }

  return (
    <div class="panel">
      <h3 class="panel-title">Batch</h3>
      <p class="muted small">
        Resize, convert, and remove backgrounds on many files at once, then upload. All local except
        the upload.
      </p>

      <label>
        Images
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => (files.value = Array.from(e.currentTarget.files ?? []))}
        />
      </label>

      <label>
        Max width (px, 0 = keep)
        <input
          type="number"
          min={0}
          value={maxWidth.value}
          onInput={(e) => (maxWidth.value = Number(e.currentTarget.value) || 0)}
        />
      </label>

      <label>
        Format
        <select
          value={format.value}
          onChange={(e) => (format.value = e.currentTarget.value as Format)}
        >
          <option value="keep">Keep original</option>
          <option value="webp">WebP</option>
          <option value="jpeg">JPEG</option>
          <option value="png">PNG</option>
        </select>
      </label>

      {format.value !== "keep" && format.value !== "png" && (
        <label>
          Quality ({quality.value})
          <input
            type="range"
            min={10}
            max={100}
            value={quality.value}
            onInput={(e) => (quality.value = Number(e.currentTarget.value))}
          />
        </label>
      )}

      <label class="checkbox">
        <input
          type="checkbox"
          checked={removeBg.value}
          onChange={(e) => (removeBg.value = e.currentTarget.checked)}
        />
        Remove background (client-side)
      </label>

      <button
        class="primary"
        type="button"
        disabled={busy.value || files.value.length === 0}
        onClick={process}
      >
        Process {files.value.length || ""} {files.value.length === 1 ? "image" : "images"}
      </button>

      {error.value && <p class="error">{error.value}</p>}

      {rows.value.length > 0 && (
        <ul class="batch-list">
          {rows.value.map((row, i) => (
            <li key={`${row.name}-${i}`} class={`batch-row ${row.status}`}>
              <span class="batch-name">{row.name}</span>
              <span class="batch-status">{row.message || row.status}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
