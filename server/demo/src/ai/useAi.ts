import type { Asset } from "../cloud/api"

async function post<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(url, {
    method: "POST",
    credentials: "include",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  })
  if (!res.ok) {
    const data = (await res.json().catch(() => null)) as { error?: string } | null
    throw new Error(data?.error || `Request failed (${res.status})`)
  }
  return res.json() as Promise<T>
}

export const IMAGE_MODELS = [
  "gemini-2.5-flash-image",
  "gemini-3.1-flash-image",
  "gemini-3-pro-image",
]

export function generateImage(prompt: string, model?: string): Promise<{ asset: Asset }> {
  return post("/api/ai/generate", { prompt, model })
}

export function editImage(
  assetId: number,
  prompt: string,
  model?: string,
): Promise<{ asset: Asset }> {
  return post("/api/ai/edit", { assetId, prompt, model })
}

export function describeAsset(
  assetId: number,
): Promise<{ id: number; description: string | null }> {
  return post("/api/ai/describe", { assetId })
}
