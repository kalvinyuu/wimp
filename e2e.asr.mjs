import { chromium } from "playwright"
import { execFileSync, spawn } from "node:child_process"
import { mkdtempSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { setTimeout as delay } from "node:timers/promises"

// Opt-in proof for the model-backed paths: Whisper word timestamps, filler
// removal, caption editing and Opus-MT translation. It needs macOS `say` to
// generate a speech fixture, so it skips elsewhere. First run downloads ~80 MB
// for Whisper and another ~80 MB for the English -> Spanish model.

const have = (bin) => {
  try {
    execFileSync("which", [bin], { stdio: "ignore" })
    return true
  } catch {
    return false
  }
}

if (!have("say") || !have("ffmpeg")) {
  console.log("SKIP - ASR e2e needs macOS say and ffmpeg on PATH")
  process.exit(0)
}

const DIR = mkdtempSync(join(tmpdir(), "wimp-asr-e2e-"))
const SPEECH = join(DIR, "speech.mp4")
const AIFF = join(DIR, "speech.aiff")

execFileSync("say", [
  "-o",
  AIFF,
  "Hello, um, this is a test of the caption system. Uh, it should find these filler words.",
])
execFileSync("ffmpeg", [
  "-y",
  "-loglevel",
  "error",
  "-f",
  "lavfi",
  "-i",
  "color=c=navy:s=320x240:d=10:r=30",
  "-i",
  AIFF,
  "-shortest",
  "-c:v",
  "libx264",
  "-pix_fmt",
  "yuv420p",
  "-c:a",
  "aac",
  SPEECH,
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
const page = await browser.newPage({ acceptDownloads: true })
const errors = []
page.on("console", (m) => m.type() === "error" && errors.push(m.text()))
page.on("pageerror", (e) => errors.push(String(e)))
page.setDefaultTimeout(900_000)

await page.goto("http://localhost:5173/#video", { waitUntil: "networkidle" })
await page.locator('input[type="file"][accept="video/*"]').setInputFiles(SPEECH)
await page.waitForFunction(() => {
  const el = document.querySelector('input[aria-label="Scrub"]')
  return el && Number(el.getAttribute("max")) > 1
})

await page.getByRole("button", { name: "Transcribe" }).click()
await page.waitForFunction(() => /words · \d+ removed/.test(document.body.innerText), null, {
  timeout: 900_000,
})
const summary = await page.locator("text=/\\d+ words · \\d+ removed/").innerText()
const wordCount = Number(summary.match(/(\d+) words/)?.[1] ?? 0)
const removedCount = Number(summary.match(/(\d+) removed/)?.[1] ?? 0)
check("Whisper produced words", wordCount > 0, `${wordCount} words`)
check("fillers were auto-marked", removedCount > 0, `${removedCount} removed`)

await page.locator('input[aria-label="Caption 1"]').waitFor()
const generated = await page.locator('input[aria-label="Caption 1"]').inputValue()
check("caption cues were generated", generated.length > 0, generated)

await page.locator('input[aria-label="Caption 1"]').fill("EDITED LINE")
check(
  "caption text is editable",
  (await page.locator('input[aria-label="Caption 1"]').inputValue()) === "EDITED LINE",
)

await page.getByRole("button", { name: "Translate" }).click()
await page.waitForFunction(
  () => {
    const input = document.querySelector('input[aria-label="Caption 1"]')
    return input && input.value && input.value !== "EDITED LINE"
  },
  null,
  { timeout: 900_000 },
)
const translated = await page.locator('input[aria-label="Caption 1"]').inputValue()
check("translation replaced the edited line", translated !== "EDITED LINE", translated)
check("no console/page errors", errors.length === 0, errors.slice(0, 3).join(" | "))

await browser.close()
if (server) server.kill()

const failed = results.filter((r) => !r).length
console.log(`\n${results.length - failed}/${results.length} passed`)
process.exit(failed ? 1 : 0)
