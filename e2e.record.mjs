import { chromium } from "playwright"
import { spawn } from "node:child_process"
import { setTimeout as delay } from "node:timers/promises"

let server = null
const up = await fetch("http://localhost:4173/")
  .then((r) => r.ok)
  .catch(() => false)
if (!up) {
  server = spawn(
    "bunx",
    [
      "--bun",
      "vite",
      "preview",
      "--config",
      "vite.site.config.ts",
      "--port",
      "4173",
      "--strictPort",
    ],
    { cwd: process.cwd(), stdio: "ignore" },
  )
  for (let i = 0; i < 60; i++) {
    await delay(500)
    if (
      await fetch("http://localhost:4173/")
        .then((r) => r.ok)
        .catch(() => false)
    )
      break
  }
}

const browser = await chromium.launch({
  args: ["--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream"],
})
let failures = 0
const check = (label, ok, extra = "") => {
  console.log(`${ok ? "PASS" : "FAIL"} - ${label}${extra ? ` (${extra})` : ""}`)
  if (!ok) failures++
}

try {
  const page = await browser.newPage({ viewport: { width: 1000, height: 800 } })
  const errors = []
  page.on("pageerror", (e) => errors.push(String(e)))
  await page.goto("http://localhost:4173/#video", { waitUntil: "networkidle" })

  check("video page rendered", (await page.getByText("Wimp Video").count()) > 0)
  await page.getByRole("button", { name: "Record", exact: true }).click()
  await page.waitForSelector('[role="dialog"][aria-label="Record a video"]')
  check("record dialog opens", true)

  const start = page.getByRole("button", { name: "Start recording", exact: true })
  await page.waitForFunction(
    () => {
      const buttons = [...document.querySelectorAll('[role="dialog"] button')]
      const btn = buttons.find((b) => b.textContent?.trim() === "Start recording")
      return btn && !btn.disabled
    },
    { timeout: 15000 },
  )
  check("camera + mic ready", true)
  await start.click()
  await page.waitForTimeout(1400)
  await page.getByRole("button", { name: "Stop & use", exact: true }).click()
  await page.waitForSelector('[role="dialog"][aria-label="Record a video"]', { state: "detached" })
  await page.waitForTimeout(700)

  const loaded = await page.evaluate(() => {
    const video = document.querySelector("video")
    if (!video) return { ok: false, reason: "no video element" }
    return {
      ok: video.src.startsWith("blob:"),
      src: video.src.slice(0, 30),
      duration: video.duration,
      width: video.videoWidth,
      height: video.videoHeight,
    }
  })
  check("recording loaded into the video editor", loaded.ok, JSON.stringify(loaded))
  check("recording has a duration", Number.isFinite(loaded.duration) && loaded.duration > 0)
  check("no page errors", errors.length === 0, errors.join("; "))
} finally {
  await browser.close()
  server?.kill()
}

if (failures) {
  console.error(`\n${failures} recording check(s) failed`)
  process.exit(1)
}
console.log("\nvideo recording e2e: all checks passed")
