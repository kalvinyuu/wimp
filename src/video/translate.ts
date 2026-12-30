import type { Cue } from "./types"

/** Pairs with a converted Opus-MT bundle. English is the hub for all of them. */
export const LANGUAGES = [
  { code: "en", name: "English" },
  { code: "es", name: "Spanish" },
  { code: "fr", name: "French" },
  { code: "de", name: "German" },
  { code: "it", name: "Italian" },
] as const

export type LanguageCode = (typeof LANGUAGES)[number]["code"]

export const targetsFor = (source: LanguageCode): LanguageCode[] =>
  source === "en" ? LANGUAGES.filter((l) => l.code !== "en").map((l) => l.code) : ["en"]

type TranslationPipeline = (
  text: string,
) => Promise<{ translation_text?: string }[] | { translation_text?: string }>

let loaded: { key: string; promise: Promise<TranslationPipeline> } | null = null
let report: ((p: number) => void) | null = null

async function load(
  source: LanguageCode,
  target: LanguageCode,
  onProgress?: (p: number) => void,
): Promise<TranslationPipeline> {
  const key = `${source}-${target}`
  if (loaded?.key !== key) {
    report = onProgress ?? null
    loaded = {
      key,
      promise: (async () => {
        const { pipeline } = await import("@huggingface/transformers")
        return (await pipeline("translation", `Xenova/opus-mt-${key}`, {
          dtype: "q8",
          progress_callback: (p: { status: string; progress?: number }) => {
            if (p.status === "progress" && typeof p.progress === "number") {
              report?.(p.progress / 100)
            }
          },
        })) as unknown as TranslationPipeline
      })(),
    }
  }
  return loaded.promise
}

const textOf = (result: Awaited<ReturnType<TranslationPipeline>>): string => {
  const first = Array.isArray(result) ? result[0] : result
  return first?.translation_text?.trim() ?? ""
}

/** Translate cue text one cue at a time so the timings stay untouched. */
export async function translateCues(
  cues: Cue[],
  source: LanguageCode,
  target: LanguageCode,
  onProgress?: (p: number) => void,
): Promise<Cue[]> {
  if (cues.length === 0 || source === target) return cues

  const pipe = await load(source, target, (p) => onProgress?.(p * 0.5))
  const out: Cue[] = []
  for (let i = 0; i < cues.length; i++) {
    const text = textOf(await pipe(cues[i].text))
    out.push({ ...cues[i], text: text || cues[i].text })
    onProgress?.(0.5 + ((i + 1) / cues.length) * 0.5)
  }
  return out
}
