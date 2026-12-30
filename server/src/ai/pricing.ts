/**
 * Rough USD pricing for the Gemini models wimp calls. Image models bill per
 * generated image (plus input tokens); text models bill per token. Values are
 * approximate list prices — override the model names via env if you switch.
 */

export const IMAGE_MODEL = process.env.GEMINI_IMAGE_MODEL || "gemini-2.5-flash-image"
export const TEXT_MODEL = process.env.GEMINI_TEXT_MODEL || "gemini-2.5-flash"

interface ImagePricing {
  perImage: number
  inputPer1M: number
}

interface TextPricing {
  inputPer1M: number
  outputPer1M: number
}

const IMAGE_PRICING: Record<string, ImagePricing> = {
  "gemini-2.5-flash-image": { perImage: 0.039, inputPer1M: 0.3 },
  "gemini-3.1-flash-image": { perImage: 0.055, inputPer1M: 0.3 },
  "gemini-3-pro-image": { perImage: 0.09, inputPer1M: 1.25 },
}

const TEXT_PRICING: Record<string, TextPricing> = {
  "gemini-2.5-flash": { inputPer1M: 0.3, outputPer1M: 2.5 },
  "gemini-2.5-pro": { inputPer1M: 1.25, outputPer1M: 10 },
}

const DEFAULT_IMAGE: ImagePricing = { perImage: 0.039, inputPer1M: 0.3 }
const DEFAULT_TEXT: TextPricing = { inputPer1M: 0.3, outputPer1M: 2.5 }

export function imageCostUsd(
  model: string,
  { imageCount, promptTokens }: { imageCount: number; promptTokens: number },
): number {
  const p = IMAGE_PRICING[model] ?? DEFAULT_IMAGE
  return imageCount * p.perImage + (promptTokens / 1_000_000) * p.inputPer1M
}

export function textCostUsd(
  model: string,
  { promptTokens, completionTokens }: { promptTokens: number; completionTokens: number },
): number {
  const p = TEXT_PRICING[model] ?? DEFAULT_TEXT
  return (promptTokens / 1_000_000) * p.inputPer1M + (completionTokens / 1_000_000) * p.outputPer1M
}
