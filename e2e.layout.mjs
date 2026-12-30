import { chromium } from "playwright"
import { spawn } from "node:child_process"
import { setTimeout as delay } from "node:timers/promises"

// Same dev-server bootstrap as the other e2e scripts.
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

const browser = await chromium.launch()
try {
  const mobile = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 3,
  })
  await mobile.goto("http://localhost:5173/", { waitUntil: "networkidle" })
  await mobile.waitForTimeout(400)

  const layout = await mobile.evaluate(() => {
    const dock = document.querySelector('nav[aria-label="Editor tools"]')
    const main = document.querySelector("main")
    const rect = dock?.getBoundingClientRect()
    return {
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      dock: rect ? { top: rect.top, bottom: rect.bottom, right: rect.right } : null,
      dockButtons: dock ? dock.querySelectorAll("button, label").length : 0,
      mainHeight: main?.getBoundingClientRect().height ?? 0,
      glowsVisible: [...document.querySelectorAll(".floating-glow")].some(
        (el) => el.getBoundingClientRect().width > 0,
      ),
    }
  })
  check("no horizontal overflow", layout.scrollWidth === layout.clientWidth)
  check("bottom dock is on screen", !!layout.dock && layout.dock.bottom <= 844)
  check("dock has all buttons", layout.dockButtons >= 6)
  check("canvas area keeps most of the phone", layout.mainHeight > 500)
  check("decorative glows hidden on mobile", !layout.glowsVisible)

  // A 5000x3000 photo (48MP-adjacent) used to exceed the canvas limit on iOS.
  const png = await mobile.evaluate(async () => {
    const canvas = document.createElement("canvas")
    canvas.width = 5000
    canvas.height = 3000
    const ctx = canvas.getContext("2d")
    const gradient = ctx.createLinearGradient(0, 0, 5000, 3000)
    gradient.addColorStop(0, "#22d3ee")
    gradient.addColorStop(1, "#f43f5e")
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 5000, 3000)
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"))
    const bytes = new Uint8Array(await blob.arrayBuffer())
    let binary = ""
    for (let i = 0; i < bytes.length; i += 0x8000)
      binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
    return btoa(binary)
  })

  await mobile.setInputFiles("#wimp-file-input", {
    name: "big-photo.png",
    mimeType: "image/png",
    buffer: Buffer.from(png, "base64"),
  })
  await mobile.waitForFunction(
    () => {
      const canvas = document.querySelector('canvas[aria-label="Canvas for image editing"]')
      return canvas instanceof HTMLCanvasElement && canvas.width > 800
    },
    { timeout: 15000 },
  )
  await mobile.waitForTimeout(500)

  const photo = await mobile.evaluate(() => {
    const canvas = document.querySelector('canvas[aria-label="Canvas for image editing"]')
    const main = document.querySelector("main")
    if (!(canvas instanceof HTMLCanvasElement) || !main) return { ok: false }
    const ctx = canvas.getContext("2d")
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height)
    let nonEmpty = 0
    for (let i = 3; i < data.length; i += 4) if (data[i] > 0) nonEmpty++
    const r = canvas.getBoundingClientRect()
    const m = main.getBoundingClientRect()
    return {
      ok: nonEmpty > 0,
      width: canvas.width,
      height: canvas.height,
      nonEmpty,
      onScreen: r.width > 20 && r.height > 20 && r.right <= m.right + 2 && r.left >= m.left - 2,
    }
  })
  check("large phone photo downsized to the safe edge", photo.width <= 4096 && photo.width > 800)
  check("photo pixels rendered", photo.ok)
  check("photo is visible in the canvas area", photo.onScreen)
  console.log("  canvas:", photo)

  await mobile.getByRole("button", { name: "Tools" }).click()
  await mobile.waitForSelector('[role="dialog"][aria-label="Tools"]')
  check("tools sheet opens", true)
  await mobile.getByRole("button", { name: "Draw" }).click()
  await mobile.getByRole("button", { name: "Done" }).click()
  await mobile.waitForSelector('[role="dialog"][aria-label="Tools"]', { state: "detached" })
  check("tools sheet closes", true)

  await mobile.getByRole("button", { name: "Layers" }).click()
  await mobile.waitForSelector('[role="dialog"][aria-label="Layers"]')
  check("layers sheet opens", true)

  const desktop = await browser.newPage({ viewport: { width: 1400, height: 900 } })
  await desktop.goto("http://localhost:5173/", { waitUntil: "networkidle" })
  await desktop.waitForTimeout(400)
  const panes = await desktop.evaluate(() => {
    const rails = [...document.querySelectorAll("aside")].map(
      (el) => el.getBoundingClientRect().width,
    )
    const main = document.querySelector("main")?.getBoundingClientRect().width ?? 0
    return {
      rails,
      main,
      dockHidden: !document.querySelector('nav[aria-label="Editor tools"]')?.offsetParent,
    }
  })
  check(
    "desktop has one right inspector, no left rail",
    panes.rails.length === 1 && panes.main > 900,
  )
  check("desktop hides the mobile dock", panes.dockHidden)
  console.log("  desktop:", panes)
} finally {
  await browser.close()
  server?.kill()
}

if (failures) {
  console.error(`\n${failures} layout check(s) failed`)
  process.exit(1)
}
console.log("\nlayout e2e: all checks passed")
