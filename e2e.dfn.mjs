import { chromium } from "playwright"
import { execFileSync, spawn } from "node:child_process"
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { setTimeout as delay } from "node:timers/promises"

// DeepFilterNet3 proof: first reduce a noise buffer directly, then run the full
// Studio export path (extract → DFN → mux → render). It downloads the ~33 MB wasm.

const DIR = mkdtempSync(join(tmpdir(), "wimp-dfn-e2e-"))
const CLIP = join(DIR, "clip.mp4")
execFileSync("ffmpeg", [
  "-y",
  "-loglevel",
  "error",
  "-f",
  "lavfi",
  "-i",
  "color=c=red:s=320x240:d=2:r=30",
  "-f",
  "lavfi",
  "-i",
  "sine=frequency=440:duration=2",
  "-f",
  "lavfi",
  "-i",
  "anoisesrc=color=white:duration=2:amplitude=0.3",
  "-filter_complex",
  "[1:a][2:a]amix=inputs=2:normalize=0[a]",
  "-map",
  "0:v",
  "-map",
  "[a]",
  "-c:v",
  "libx264",
  "-pix_fmt",
  "yuv420p",
  "-c:a",
  "aac",
  "-shortest",
  CLIP,
])

let server = null
const up = await fetch("http://localhost:5173/")
  .then((r) => r.ok)
  .catch(() => false)
if (!up) {
  server = spawn("bunx", ["--bun", "vite", "--port", "5173", "--strictPort"], {
    cwd: process.cwd(),
    stdio: "ignore",
  })
  for (let i = 0; i < 60; i++) {
    await delay(500)
    if (
      await fetch("http://localhost:5173/")
        .then((r) => r.ok)
        .catch(() => false)
    )
      break
  }
}

const results = []
const check = (label, cond, extra = "") => {
  results.push(!!cond)
  console.log(`${cond ? "PASS" : "FAIL"} - ${label}${extra ? ` (${extra})` : ""}`)
}

const browser = await chromium.launch()
const page = await browser.newPage()
const errors = []
page.on("pageerror", (e) => errors.push(String(e)))
page.on("console", (m) => m.type() === "error" && errors.push(m.text()))
page.setDefaultTimeout(300_000)

await page.goto("http://localhost:5173/", { waitUntil: "domcontentloaded" })

const model = await page.evaluate(async () => {
  const { denoisePcm } = await import("/src/video/dfn.ts")
  const n = 48000
  const pcm = new Float32Array(n)
  let seed = 1
  for (let i = 0; i < n; i++) {
    seed = (seed * 16807) % 2147483647
    pcm[i] = (seed / 2147483647) * 2 - 1
  }
  const rms = (a) => Math.sqrt(a.reduce((s, x) => s + x * x, 0) / a.length)
  const t = performance.now()
  const out = await denoisePcm(pcm, "medium")
  return {
    inRms: rms(pcm),
    outRms: rms(out),
    len: out.length,
    ms: Math.round(performance.now() - t),
  }
})
check("DFN returns the input length", model.len === 48000, `${model.len}`)
check(
  "DFN suppresses noise",
  model.outRms < model.inRms * 0.5,
  `${model.inRms.toFixed(3)} -> ${model.outRms.toFixed(3)}`,
)

const exportB64 = await page.evaluate(async (b64) => {
  const { exportVideo } = await import("/src/video/cutter.ts")
  const { applyPreset } = await import("/src/video/audio-chain.ts")
  const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))
  const file = new File([bytes], "clip.mp4", { type: "video/mp4" })
  const blob = await exportVideo(file, [{ kind: "video", start: 0, end: 2 }], {
    audio: applyPreset("studio"),
  })
  const out = new Uint8Array(await blob.arrayBuffer())
  let binary = ""
  for (let i = 0; i < out.length; i += 0x8000) {
    binary += String.fromCharCode(...out.subarray(i, i + 0x8000))
  }
  return btoa(binary)
}, readFileSync(CLIP).toString("base64"))
writeFileSync(join(DIR, "studio.mp4"), Buffer.from(exportB64, "base64"))

const info = JSON.parse(
  execFileSync("ffprobe", [
    "-v",
    "error",
    "-show_entries",
    "format=duration:stream=codec_type",
    "-of",
    "json",
    join(DIR, "studio.mp4"),
  ]).toString(),
)
check(
  "Studio export keeps audio",
  info.streams.some((s) => s.codec_type === "audio"),
)
check(
  "Studio export is ~2s",
  Number(info.format.duration) > 1.7 && Number(info.format.duration) < 2.4,
  `${Number(info.format.duration).toFixed(2)}s`,
)
check("no console/page errors", errors.length === 0, errors.slice(0, 3).join(" | "))

await browser.close()
if (server) server.kill()

const failed = results.filter((r) => !r).length
console.log(`\n${results.length - failed}/${results.length} passed`)
process.exit(failed ? 1 : 0)
