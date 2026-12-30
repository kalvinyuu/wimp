import { useSignal } from "@preact/signals"
import type { Asset } from "../cloud/api"
import { IMAGE_MODELS, describeAsset, editImage, generateImage } from "./useAi"

interface AiToolsProps {
  selected: Asset | null
  onCreated: (asset: Asset) => void
  onDescribed: (id: number, description: string | null) => void
}

export function AiTools({ selected, onCreated, onDescribed }: AiToolsProps) {
  const prompt = useSignal("")
  const model = useSignal(IMAGE_MODELS[0])
  const busy = useSignal(false)
  const error = useSignal<string | null>(null)

  const run = async (fn: () => Promise<void>) => {
    busy.value = true
    error.value = null
    try {
      await fn()
    } catch (err) {
      error.value = (err as Error).message
    } finally {
      busy.value = false
    }
  }

  const generate = () =>
    run(async () => {
      if (!prompt.value.trim()) return
      const { asset } = await generateImage(prompt.value.trim(), model.value)
      onCreated(asset)
      prompt.value = ""
    })

  const edit = () =>
    run(async () => {
      if (!selected || !prompt.value.trim()) return
      const { asset } = await editImage(selected.id, prompt.value.trim(), model.value)
      onCreated(asset)
      prompt.value = ""
    })

  const describe = () =>
    run(async () => {
      if (!selected) return
      const { id, description } = await describeAsset(selected.id)
      onDescribed(id, description)
    })

  return (
    <div class="panel">
      <h3 class="panel-title">AI</h3>
      <p class="muted small">
        {selected
          ? `Selected: ${selected.name || `#${selected.id}`}`
          : "No image selected. Generate from a prompt."}
      </p>

      <label>
        Prompt
        <textarea
          value={prompt.value}
          onInput={(e) => (prompt.value = e.currentTarget.value)}
          rows={3}
          placeholder="A studio product shot on a white background…"
        />
      </label>

      <label>
        Model
        <select value={model.value} onChange={(e) => (model.value = e.currentTarget.value)}>
          {IMAGE_MODELS.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </label>

      <div class="button-row">
        <button
          class="primary"
          type="button"
          disabled={busy.value || !prompt.value.trim()}
          onClick={generate}
        >
          Generate
        </button>
        <button
          type="button"
          disabled={busy.value || !selected || !prompt.value.trim()}
          onClick={edit}
        >
          Edit selected
        </button>
      </div>

      <button type="button" disabled={busy.value || !selected} onClick={describe}>
        Auto-describe selected
      </button>

      {busy.value && <p class="muted small">Working…</p>}
      {error.value && <p class="error">{error.value}</p>}
    </div>
  )
}
