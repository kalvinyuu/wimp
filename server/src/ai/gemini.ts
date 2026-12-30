/**
 * Minimal Google Gemini `generateContent` client. Handles both text (describe)
 * and native image generation/editing (nano banana), reading images back as
 * base64 `inlineData`.
 */

const API_BASE = "https://generativelanguage.googleapis.com/v1beta/models"

export interface GeminiUsage {
  promptTokens: number
  completionTokens: number
  totalTokens: number
}

export interface GeminiImage {
  mimeType: string
  /** base64 (no data-url prefix) */
  data: string
}

export interface GeminiResult {
  text: string
  images: GeminiImage[]
  usage: GeminiUsage
}

export type GeminiPart = { text: string } | { inlineData: { mimeType: string; data: string } }

export interface GenerateContentOptions {
  model: string
  parts: GeminiPart[]
  /** Ask the model for image output (nano banana models). */
  imageOut?: boolean
  apiKey?: string
  signal?: AbortSignal
}

export function parseGeminiResult(json: unknown): GeminiResult {
  const candidate = (json as any)?.candidates?.[0]
  const parts: any[] = candidate?.content?.parts ?? []
  let text = ""
  const images: GeminiImage[] = []
  for (const part of parts) {
    if (typeof part?.text === "string") text += part.text
    if (part?.inlineData?.data) {
      images.push({
        mimeType: part.inlineData.mimeType ?? "image/png",
        data: part.inlineData.data,
      })
    }
  }
  const meta = (json as any)?.usageMetadata ?? {}
  return {
    text: text.trim(),
    images,
    usage: {
      promptTokens: meta.promptTokenCount ?? 0,
      completionTokens: meta.candidatesTokenCount ?? 0,
      totalTokens: meta.totalTokenCount ?? 0,
    },
  }
}

export async function generateContent({
  model,
  parts,
  imageOut = false,
  apiKey = process.env.GEMINI_API_KEY,
  signal,
}: GenerateContentOptions): Promise<GeminiResult> {
  if (!apiKey) throw new Error("GEMINI_API_KEY is not configured")

  const res = await fetch(`${API_BASE}/${model}:generateContent`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-goog-api-key": apiKey,
    },
    body: JSON.stringify({
      contents: [{ role: "user", parts }],
      generationConfig: imageOut
        ? { responseModalities: ["TEXT", "IMAGE"] }
        : { responseModalities: ["TEXT"] },
    }),
    signal,
  })

  if (!res.ok) {
    const detail = await res.text().catch(() => "")
    throw new Error(`Gemini ${res.status}: ${detail.slice(0, 300)}`)
  }

  return parseGeminiResult(await res.json())
}
