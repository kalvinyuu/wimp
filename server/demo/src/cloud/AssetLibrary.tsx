import { useSignal } from "@preact/signals"
import type { Asset } from "./api"
import { describeAsset } from "../ai/useAi"

interface AssetLibraryProps {
  assets: Asset[]
  busy: boolean
  error: string | null
  selectedId: number | null
  onUpload: (file: File) => void
  onRemove: (id: number) => void
  onInsert: (asset: Asset) => void
  onSelect: (asset: Asset) => void
  onDescribed: (id: number, description: string | null) => void
}

export function AssetLibrary({
  assets,
  busy,
  error,
  selectedId,
  onUpload,
  onRemove,
  onInsert,
  onSelect,
  onDescribed,
}: AssetLibraryProps) {
  const describing = useSignal<number | null>(null)

  const describe = async (asset: Asset) => {
    describing.value = asset.id
    try {
      const { id, description } = await describeAsset(asset.id)
      onDescribed(id, description)
    } finally {
      describing.value = null
    }
  }

  return (
    <div class="panel">
      <h3 class="panel-title">Library</h3>

      <label class="upload-button">
        Upload images
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => {
            for (const file of Array.from(e.currentTarget.files ?? [])) {
              onUpload(file)
            }
            e.currentTarget.value = ""
          }}
        />
      </label>

      {busy && <p class="muted small">Working…</p>}
      {error && <p class="error">{error}</p>}

      {assets.length === 0 && !busy && <p class="muted small">No images yet.</p>}

      <div class="asset-grid">
        {assets.map((asset) => (
          <div key={asset.id} class={`asset-card ${selectedId === asset.id ? "selected" : ""}`}>
            <button
              type="button"
              class="asset-thumb"
              title={asset.description || asset.name || undefined}
              onClick={() => {
                onSelect(asset)
                onInsert(asset)
              }}
            >
              <img src={asset.url} alt={asset.description || asset.name || ""} />
            </button>
            <div class="asset-meta">
              <span class="asset-name">{asset.name || `#${asset.id}`}</span>
              <div class="asset-actions">
                <button
                  type="button"
                  class="chip"
                  disabled={describing.value === asset.id}
                  onClick={() => describe(asset)}
                >
                  {describing.value === asset.id ? "…" : "Describe"}
                </button>
                <button type="button" class="chip danger" onClick={() => onRemove(asset.id)}>
                  Delete
                </button>
              </div>
            </div>
            {asset.description && <p class="asset-desc">{asset.description}</p>}
          </div>
        ))}
      </div>
    </div>
  )
}
