import { useSignal } from "@preact/signals"
import { Wimp, addImageAsLayer } from "@shopg41/wimp"
import type { Asset } from "./api"
import { AssetLibrary } from "./AssetLibrary"
import { useAssets } from "./useAssets"
import { AiTools } from "../ai/AiTools"
import { BatchPanel } from "../ai/BatchPanel"

type Tab = "library" | "ai" | "batch"

interface StudioProps {
  user: { name: string; email: string }
  onSignOut: () => void
}

export function Studio({ user, onSignOut }: StudioProps) {
  const { assets, setAssets, busy, error, upload, remove } = useAssets()
  const tab = useSignal<Tab>("library")
  const selected = useSignal<Asset | null>(null)

  const addAsset = (asset: Asset) => {
    setAssets((prev) => [asset, ...prev.filter((a) => a.id !== asset.id)])
    selected.value = asset
  }

  const markDescribed = (id: number, description: string | null) => {
    setAssets((prev) => prev.map((a) => (a.id === id ? { ...a, description } : a)))
    if (selected.value && selected.value.id === id) {
      selected.value = { ...selected.value, description }
    }
  }

  return (
    <div class="studio">
      <header class="studio-header">
        <div class="studio-brand">
          <span class="studio-logo">W</span>
          <h1 class="brand">wimp</h1>
          <span class="muted small">cloud editor</span>
        </div>
        <div class="studio-user">
          <span class="muted small">{user.email}</span>
          <button class="ghost" type="button" onClick={onSignOut}>
            Sign out
          </button>
        </div>
      </header>

      <div class="studio-body">
        <aside class="studio-panel">
          <div class="tabs">
            {(["library", "ai", "batch"] as Tab[]).map((t) => (
              <button
                key={t}
                type="button"
                class={`tab ${tab.value === t ? "active" : ""}`}
                onClick={() => (tab.value = t)}
              >
                {t === "ai" ? "AI" : t[0].toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>

          {tab.value === "library" && (
            <AssetLibrary
              assets={assets.value}
              busy={busy.value}
              error={error.value}
              selectedId={selected.value?.id ?? null}
              onUpload={(file) => upload(file)}
              onRemove={remove}
              onInsert={(asset) => addImageAsLayer(asset.url)}
              onSelect={(asset) => {
                selected.value = asset
              }}
              onDescribed={markDescribed}
            />
          )}
          {tab.value === "ai" && (
            <AiTools selected={selected.value} onCreated={addAsset} onDescribed={markDescribed} />
          )}
          {tab.value === "batch" && <BatchPanel onUploaded={addAsset} />}
        </aside>

        <main class="studio-editor">
          <Wimp chrome={false} />
        </main>
      </div>
    </div>
  )
}
