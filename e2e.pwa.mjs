import { execFileSync, spawn } from "node:child_process"
import { chromium } from "playwright"
import { setTimeout as delay } from "node:timers/promises"

// Production-build PWA proof: manifest, icons, service worker, mobile layout and
// an offline reload. Runs against `vite preview`, so it exercises the hashed
// bundle the box actually serves.

if (process.env.SKIP_BUILD !== "1") {
  execFileSync("bun", ["run", "build:site"], { stdio: "inherit" })
}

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

const results = []
const check = (label, cond, extra = "") => {
  results.push(!!cond)
  console.log(`${cond ? "PASS" : "FAIL"} - ${label}${extra ? ` (${extra})` : ""}`)
}

const browser = await chromium.launch()
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
})
const page = await context.newPage()
const errors = []
page.on("pageerror", (e) => errors.push(String(e)))
page.on("console", (m) => m.type() === "error" && errors.push(m.text()))
page.setDefaultTimeout(120_000)

await page.goto("http://localhost:4173/#video", { waitUntil: "domcontentloaded" })
await page.getByText("Wimp Video").waitFor()
check("video page renders at 390x844", true)
check("cross-origin isolated", await page.evaluate(() => self.crossOriginIsolated))
check(
  "no horizontal overflow",
  await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1),
)

const manifest = await page.evaluate(async () => {
  const link = document.querySelector('link[rel="manifest"]')
  if (!link) return null
  const response = await fetch(link.href)
  return response.ok ? response.json() : null
})
check("manifest parses", manifest?.short_name === "wimp", manifest?.short_name)
check(
  "manifest has install icons",
  manifest?.icons?.some((i) => i.sizes === "192x192") &&
    manifest?.icons?.some((i) => i.sizes === "512x512"),
)

const icon = await context.request.get("http://localhost:4173/icons/icon-192.png")
check("install icon is served", icon.status() === 200, `${icon.status()}`)

const active = await page.evaluate(() =>
  navigator.serviceWorker.ready.then((registration) => !!registration.active),
)
check("service worker activates", active)

// Reload once so the worker controls the page, then prove the shell is offline.
await page.reload({ waitUntil: "domcontentloaded" })
await page.getByText("Wimp Video").waitFor()
check(
  "service worker controls the page",
  await page.evaluate(() => !!navigator.serviceWorker.controller),
)

await context.setOffline(true)
await page.reload({ waitUntil: "domcontentloaded" })
await page.getByText("Wimp Video").waitFor()
check("video page loads offline", true)

// Chromium logs the blocked network request itself; ignore that one line.
const realErrors = errors.filter((e) => !e.includes("ERR_INTERNET_DISCONNECTED"))
check("no console/page errors", realErrors.length === 0, realErrors.slice(0, 3).join(" | "))

await browser.close()
if (server) server.kill()

const failed = results.filter((r) => !r).length
console.log(`\n${results.length - failed}/${results.length} passed`)
process.exit(failed ? 1 : 0)
