import { chromium } from "playwright"
import { spawn } from "node:child_process"
import { setTimeout as delay } from "node:timers/promises"

// Same dev-server bootstrap as e2e.smoke.mjs.
let server = null
const up = await fetch("http://localhost:5173/")
  .then((r) => r.ok)
  .catch(() => false)
if (!up) {
  server = spawn("bunx", ["--bun", "vite"], { cwd: process.cwd(), stdio: "ignore" })
  for (let i = 0; i < 40; i++) {
    await delay(500)
    const ok = await fetch("http://localhost:5173/")
      .then((r) => r.ok)
      .catch(() => false)
    if (ok) break
  }
}

let failures = 0
const check = (label, ok) => {
  console.log(`${ok ? "PASS" : "FAIL"} - ${label}`)
  if (!ok) failures++
}

const browser = await chromium.launch({
  args: ["--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream"],
})
try {
  const page = await browser.newPage({ viewport: { width: 1400, height: 900 } })
  await page.goto("http://localhost:5173/", { waitUntil: "networkidle" })
  await page.waitForTimeout(400)

  check(
    "canvas mounted",
    (await page.locator('canvas[aria-label="Canvas for image editing"]').count()) === 1,
  )

  await page.locator('button[aria-label="Take a photo"]').click({ force: true })
  await page.waitForSelector('[role="dialog"][aria-label="Take a photo"]')
  check("camera dialog opens", true)

  // The button is enabled only after getUserMedia resolves and the video is ready.
  const take = page.getByRole("button", { name: "Take photo", exact: true })
  await page.waitForFunction(
    () => {
      const buttons = [...document.querySelectorAll('[role="dialog"] button')]
      const btn = buttons.find((b) => b.textContent?.trim() === "Take photo")
      return btn && !btn.disabled
    },
    { timeout: 15000 },
  )
  check("webcam preview is ready", true)

  await take.click()
  await page.waitForSelector('[role="dialog"][aria-label="Take a photo"]', { state: "detached" })
  check("dialog closes after capture", true)

  await page.waitForTimeout(500)
  const captured = await page.evaluate(() => {
    const canvas = document.querySelector('canvas[aria-label="Canvas for image editing"]')
    if (!(canvas instanceof HTMLCanvasElement)) return { ok: false, reason: "no canvas" }
    const ctx = canvas.getContext("2d")
    if (!ctx) return { ok: false, reason: "no 2d context" }
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height)
    let nonEmpty = 0
    for (let i = 3; i < data.length; i += 4) if (data[i] > 0) nonEmpty++
    return { ok: nonEmpty > 0, width: canvas.width, height: canvas.height, nonEmpty }
  })
  check("captured frame loaded into the canvas", captured.ok)
  console.log("  canvas:", captured)
} finally {
  await browser.close()
  server?.kill()
}

if (failures) {
  console.error(`\n${failures} camera check(s) failed`)
  process.exit(1)
}
console.log("\ncamera e2e: all checks passed")
