import { chromium } from "playwright"
import { spawn } from "node:child_process"
import { setTimeout as delay } from "node:timers/promises"

// Start the dev server if it isn't already running.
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

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1400, height: 900 } })
const errors = []
page.on("console", (m) => {
  if (m.type() === "error") errors.push(m.text())
})
page.on("pageerror", (e) => errors.push(String(e)))

await page.goto("http://localhost:5173/", { waitUntil: "networkidle" })
await page.waitForTimeout(400)

const check = (label, cond) => console.log(`${cond ? "PASS" : "FAIL"} - ${label}`)
const toolBtn = (label) => page.locator(`button[aria-label="${label}"]`).click({ force: true })

check(
  "canvas mounted",
  (await page.locator('canvas[aria-label="Canvas for image editing"]').count()) === 1,
)
check("toolbar visible", (await page.locator(".toolbar-container").count()) === 1)
check("5 tool buttons", (await page.locator(".toolbar-group button[aria-label]").count()) >= 5)

const canvasBox = await page.locator('canvas[aria-label="Canvas for image editing"]').boundingBox()

// --- Pencil: draw, undo, redo ---
await toolBtn("Pencil")
await page.waitForTimeout(120)
await page.mouse.move(canvasBox.x + 100, canvasBox.y + 100)
await page.mouse.down()
await page.mouse.move(canvasBox.x + 200, canvasBox.y + 200, { steps: 10 })
await page.waitForTimeout(120)
const liveAlpha = await page.evaluate(() => {
  const ctx = document.querySelector("canvas").getContext("2d")
  return ctx.getImageData(150, 150, 1, 1).data[3]
})
check("stroke visible before pointerup", liveAlpha > 0)
await page.mouse.up()
await page.waitForTimeout(200)
const strokeAlpha = await page.evaluate(() => {
  const ctx = document.querySelector("canvas").getContext("2d")
  return ctx.getImageData(150, 150, 1, 1).data[3]
})
check("stroke drawn", strokeAlpha > 0)

await page.click('button[title="Undo (Ctrl+Z)"]', { force: true })
await page.waitForTimeout(200)
const undoAlpha = await page.evaluate(() => {
  const ctx = document.querySelector("canvas").getContext("2d")
  return ctx.getImageData(150, 150, 1, 1).data[3]
})
check("undo cleared stroke (single press)", undoAlpha === 0)

await page.click('button[title="Redo (Ctrl+Y)"]', { force: true })
await page.waitForTimeout(200)
const redoAlpha = await page.evaluate(() => {
  const ctx = document.querySelector("canvas").getContext("2d")
  return ctx.getImageData(150, 150, 1, 1).data[3]
})
check("redo restored stroke", redoAlpha > 0)

// --- Crop: enter, drag selection, apply ---
await toolBtn("Crop")
await page.waitForTimeout(120)
await page.click("button:has-text('Start crop')")
await page.waitForTimeout(120)
await page.mouse.move(canvasBox.x + 20, canvasBox.y + 20)
await page.mouse.down()
await page.mouse.move(canvasBox.x + 180, canvasBox.y + 120, { steps: 8 })
await page.mouse.up()
await page.waitForTimeout(150)
check("crop apply appears", (await page.locator("button:has-text('Apply crop')").count()) === 1)
await page.click("button:has-text('Apply crop')")
await page.waitForTimeout(250)
const size = await page.evaluate(() => {
  const c = document.querySelector("canvas")
  return [c.width, c.height]
})
check("crop applied", size[0] < 800 && size[1] < 600)

// --- Text: add, edit, bake ---
await toolBtn("Text")
await page.waitForTimeout(120)
const box2 = await page.locator('canvas[aria-label="Canvas for image editing"]').boundingBox()
await page.mouse.click(box2.x + 40, box2.y + 40)
await page.waitForTimeout(150)
check("text editor appears", (await page.locator("#text-input").count()) === 1)
await page.fill("#text-input", "hello")
await page.click("button:has-text('Bake')")
await page.waitForTimeout(250)
const textAlpha = await page.evaluate(() => {
  const ctx = document.querySelector("canvas").getContext("2d")
  const d = ctx.getImageData(48, 48, 1, 1).data
  return d[3]
})
check("text baked", textAlpha > 0)

// --- Filters ---
await page.click("button:has-text('grayscale')")
await page.waitForTimeout(250)

// --- Zoom via ctrl+wheel on viewport ---
await page.mouse.move(box2.x + 100, box2.y + 100)
await page.keyboard.down("Control")
await page.mouse.wheel(0, -240)
await page.keyboard.up("Control")
await page.waitForTimeout(300)
const zoomLabel = await page.locator(".zoom-display").textContent()
check("wheel zoomed (" + zoomLabel + ")", zoomLabel !== "100%")

// --- Adjustments: brightness to max, apply, pixel should change ---
const adjBefore = await page.evaluate(() => {
  const ctx = document.querySelector("canvas").getContext("2d")
  const d = ctx.getImageData(48, 48, 1, 1).data
  return d[0] + d[1] + d[2]
})
await page.locator("#brightness-slider").press("End")
await page.waitForTimeout(150)
await page.click("button:has-text('Apply')")
await page.waitForTimeout(250)
const adjAfter = await page.evaluate(() => {
  const ctx = document.querySelector("canvas").getContext("2d")
  const d = ctx.getImageData(48, 48, 1, 1).data
  return d[0] + d[1] + d[2]
})
check("brightness applied (" + adjBefore + " -> " + adjAfter + ")", adjAfter !== adjBefore)

// --- Blur: mark a region and apply secure blur ---
await toolBtn("Blur")
await page.waitForTimeout(120)
const box3 = await page.locator('canvas[aria-label="Canvas for image editing"]').boundingBox()
const hashCanvas = () =>
  page.evaluate(() => {
    const ctx = document
      .querySelector('canvas[aria-label="Canvas for image editing"]')
      .getContext("2d")
    const d = ctx.getImageData(0, 0, 160, 100).data
    let h = 0
    for (let i = 0; i < d.length; i += 40) h = (h * 31 + d[i]) | 0
    return h
  })
const blurBefore = await hashCanvas()
await page.mouse.move(box3.x + 40, box3.y + 40)
await page.mouse.down()
await page.mouse.move(box3.x + 70, box3.y + 70, { steps: 6 })
await page.mouse.up()
await page.waitForTimeout(150)
await page.click("button:has-text('Apply secure blur')")
await page.waitForTimeout(400)
const blurAfter = await hashCanvas()
check("secure blur applied (" + blurBefore + " -> " + blurAfter + ")", blurBefore !== blurAfter)

// --- Pan: no active overlay (crop tool, crop off), drag to pan ---
await toolBtn("Crop")
await page.waitForTimeout(120)
const transformBefore = await page.evaluate(() => {
  return document.querySelector("main > div > div").style.transform
})
const box4 = await page.locator('canvas[aria-label="Canvas for image editing"]').boundingBox()
await page.mouse.move(box4.x + 50, box4.y + 50)
await page.mouse.down()
await page.mouse.move(box4.x + 100, box4.y + 80, { steps: 5 })
await page.mouse.up()
await page.waitForTimeout(150)
const transformAfter = await page.evaluate(() => {
  return document.querySelector("main > div > div").style.transform
})
check(
  "pan moved (" + transformBefore + " -> " + transformAfter + ")",
  transformBefore !== transformAfter,
)

console.log("console errors:", errors.length ? errors : "none")
await browser.close()
if (server) server.kill()
