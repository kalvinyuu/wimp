export interface Asset {
  id: number
  tenantId: number
  userId: string | null
  key: string
  url: string
  name: string | null
  mime: string
  width: number
  height: number
  size: number | null
  description: string | null
  projectData: unknown
  createdAt: string
  updatedAt: string
}

async function jsonFetch<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, { credentials: "include", ...init })
  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { error?: string } | null
    throw new Error(body?.error || `Request failed (${res.status})`)
  }
  return res.json() as Promise<T>
}

export function listAssetsApi(): Promise<{ assets: Asset[] }> {
  return jsonFetch("/api/assets")
}

export function uploadAssetApi(
  file: File | Blob,
  meta: { name?: string; width?: number; height?: number } = {},
): Promise<{ asset: Asset }> {
  const form = new FormData()
  form.append("file", file, meta.name ?? (file as File).name ?? "image.png")
  if (meta.width) form.append("width", String(meta.width))
  if (meta.height) form.append("height", String(meta.height))
  return jsonFetch("/api/assets", { method: "POST", body: form })
}

export function deleteAssetApi(id: number): Promise<{ ok: true }> {
  return jsonFetch(`/api/assets/${id}`, { method: "DELETE" })
}

export async function imageSize(blob: Blob): Promise<{ width: number; height: number }> {
  try {
    const bitmap = await createImageBitmap(blob)
    const size = { width: bitmap.width, height: bitmap.height }
    bitmap.close()
    return size
  } catch {
    return { width: 0, height: 0 }
  }
}
