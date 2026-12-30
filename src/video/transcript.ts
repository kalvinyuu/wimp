import type { Cue, Range, Segment, Word } from "./types"

/**
 * Pure timeline/transcript rules. No ffmpeg, no DOM, so `bun test` can cover
 * them without a wasm core.
 */

/** Sorted, merged spans. Overlaps and touches collapse into one. */
export function mergeRanges(ranges: Range[]): Range[] {
  const sorted = ranges
    .filter((r) => r.end > r.start)
    .map((r) => ({ start: r.start, end: r.end }))
    .sort((a, b) => a.start - b.start)
  const out: Range[] = []
  for (const r of sorted) {
    const last = out[out.length - 1]
    if (last && r.start <= last.end + 1e-6) last.end = Math.max(last.end, r.end)
    else out.push({ ...r })
  }
  return out
}

/** What is left of [start, end] once `removed` is taken out. */
export function subtract(start: number, end: number, removed: Range[]): Range[] {
  const spans = mergeRanges(
    removed.map((r) => ({
      start: Math.max(start, r.start),
      end: Math.min(end, r.end),
    })),
  )
  const out: Range[] = []
  let cursor = start
  for (const r of spans) {
    if (r.start > cursor) out.push({ start: cursor, end: r.start })
    cursor = Math.max(cursor, r.end)
  }
  if (cursor < end) out.push({ start: cursor, end })
  // A sliver shorter than a frame is not worth a cut.
  return out.filter((r) => r.end - r.start > 0.05)
}

/**
 * Expand the editorial timeline (`timeline`) with the source spans that are cut
 * out. Stills stay where they are; a video section becomes zero or more kept
 * slices.
 */
export function planTimeline(timeline: Segment[], removed: Range[] = []): Segment[] {
  if (removed.length === 0) return timeline
  const out: Segment[] = []
  for (const seg of timeline) {
    if (seg.kind === "still") {
      out.push(seg)
      continue
    }
    for (const keep of subtract(seg.start, seg.end, removed)) {
      out.push({ kind: "video", start: keep.start, end: keep.end })
    }
  }
  return out
}

const lengthOf = (seg: Segment): number =>
  seg.kind === "still" ? seg.seconds : seg.end - seg.start

export function outputDuration(plan: Segment[]): number {
  return plan.reduce((sum, seg) => sum + lengthOf(seg), 0)
}

/**
 * Source time → output time. `t` inside a cut clamps to the end of the kept
 * slice before it, and stills only count once the source has reached them.
 */
export function mapSourceTime(plan: Segment[], t: number): number {
  let out = 0
  for (const seg of plan) {
    if (seg.kind === "still") {
      out += seg.seconds
      continue
    }
    if (t < seg.start) return out
    if (t <= seg.end) return out + (t - seg.start)
    out += seg.end - seg.start
  }
  return out
}

/** Unambiguous disfluencies only. "like"/"you know" are click-to-remove. */
const FILLERS = new Set(["um", "umm", "uhm", "uh", "erm", "er", "ah", "eh", "hmm", "mm", "mhm"])

const normalize = (text: string): string =>
  text
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z]/g, "")

export function findFillers(words: Word[]): number[] {
  const found: number[] = []
  for (let i = 0; i < words.length; i++) {
    if (FILLERS.has(normalize(words[i].text))) found.push(i)
  }
  return found
}

const MAX_CHARS = 42
const MAX_SECONDS = 6
const GAP = 0.8

/** Words → readable caption lines. */
export function groupCues(words: Word[]): Cue[] {
  const cues: Cue[] = []
  let line: Word[] = []

  const flush = (): void => {
    if (line.length === 0) return
    const text = line
      .map((w) => w.text)
      .join(" ")
      .replace(/\s+/g, " ")
      .trim()
    if (text) cues.push({ start: line[0].start, end: line[line.length - 1].end, text })
    line = []
  }

  for (const word of words) {
    const text = word.text.trim()
    if (!text) continue
    if (line.length > 0) {
      const chars = line.reduce((n, w) => n + w.text.length + 1, 0) + text.length
      const gap = word.start - line[line.length - 1].end
      if (chars > MAX_CHARS || word.end - line[0].start > MAX_SECONDS || gap > GAP) flush()
    }
    line.push({ ...word, text })
    // A full stop is a natural line break once the line has some weight.
    if (/[.!?]$/.test(text) && line.reduce((n, w) => n + w.text.length + 1, 0) > 18) flush()
  }
  flush()
  return cues
}

/** Move source-time cues onto the output timeline, dropping cut slivers. */
export function retimeCues(cues: Cue[], plan: Segment[]): Cue[] {
  const out: Cue[] = []
  for (const cue of cues) {
    const start = mapSourceTime(plan, cue.start)
    const end = mapSourceTime(plan, cue.end)
    if (end - start >= 0.2) out.push({ text: cue.text, start, end })
  }
  return out
}

/** Words → cues already placed on the output timeline. */
export function buildCaptions(words: Word[], plan: Segment[]): Cue[] {
  return retimeCues(groupCues(words), plan)
}

const stamp = (seconds: number): string => {
  const ms = Math.max(0, Math.round(seconds * 1000))
  const h = Math.floor(ms / 3_600_000)
  const m = Math.floor((ms % 3_600_000) / 60_000)
  const s = Math.floor((ms % 60_000) / 1000)
  const rest = ms % 1000
  const pad = (n: number, len = 2): string => String(n).padStart(len, "0")
  return `${pad(h)}:${pad(m)}:${pad(s)},${pad(rest, 3)}`
}

export function toSrt(cues: Cue[]): string {
  return cues
    .map((cue, i) => `${i + 1}\n${stamp(cue.start)} --> ${stamp(cue.end)}\n${cue.text}\n`)
    .join("\n")
}

/** Seconds from the `Duration:` line ffmpeg writes for `-i`. */
export function parseDuration(log: string): number {
  const match = /Duration: (\d+):(\d+):(\d+(?:\.\d+)?)/.exec(log)
  if (!match) return 0
  return Number(match[1]) * 3600 + Number(match[2]) * 60 + Number(match[3])
}
