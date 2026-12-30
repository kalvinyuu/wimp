import { chromium } from "playwright"
import { execFileSync, spawn, spawnSync } from "node:child_process"
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { setTimeout as delay } from "node:timers/promises"

// Browser proof for the video page: chop a clip, drop an edited still between
// two scenes, export, then decode the exports back in Chromium and check the
// pixels landed in the right order.
//
// Needs ffmpeg + ffprobe on PATH for the fixture and the container checks. They
// are the same binaries the page's wasm build is a port of, so a machine
// without them cannot meaningfully test this. Skip rather than fail.

const have = (bin) => {
  try {
    execFileSync("which", [bin], { stdio: "ignore" })
    return true
  } catch {
    return false
  }
}

if (!have("ffmpeg") || !have("ffprobe")) {
  console.log("SKIP - video e2e needs ffmpeg and ffprobe on PATH")
  process.exit(0)
}

const DIR = mkdtempSync(join(tmpdir(), "wimp-video-e2e-"))
const CLIP = join(DIR, "clip.mp4")
const STILL = join(DIR, "still.png")
const OUT = join(DIR, "out")
execFileSync("mkdir", ["-p", OUT])

// 6s, 320x240, red 0-3s then blue 3-6s, keyframe every second so stream-copy
// cuts land on a boundary. Audio so the copy path can be checked for it.
execFileSync("ffmpeg", [
  "-y",
  "-loglevel",
  "error",
  "-f",
  "lavfi",
  "-i",
  "color=c=red:s=320x240:d=3:r=30",
  "-f",
  "lavfi",
  "-i",
  "color=c=blue:s=320x240:d=3:r=30",
  "-f",
  "lavfi",
  "-i",
  "sine=frequency=440:duration=6",
  "-filter_complex",
  "[0:v][1:v]concat=n=2:v=1:a=0[v]",
  "-map",
  "[v]",
  "-map",
  "2:a",
  "-c:v",
  "libx264",
  "-pix_fmt",
  "yuv420p",
  "-g",
  "30",
  "-c:a",
  "aac",
  "-shortest",
  CLIP,
])
execFileSync("ffmpeg", [
  "-y",
  "-loglevel",
  "error",
  "-f",
  "lavfi",
  "-i",
  "color=c=green:s=640x480:d=1",
  "-frames:v",
  "1",
  STILL,
])

// 6s of red with tone/silence/tone, for pause detection and removal.
const PAUSE_CLIP = join(DIR, "pauses.mp4")
execFileSync("ffmpeg", [
  "-y",
  "-loglevel",
  "error",
  "-f",
  "lavfi",
  "-i",
  "color=c=red:s=320x240:d=6:r=30",
  "-f",
  "lavfi",
  "-i",
  "sine=frequency=440:duration=2",
  "-f",
  "lavfi",
  "-i",
  "anullsrc=r=48000:cl=mono:d=2",
  "-f",
  "lavfi",
  "-i",
  "sine=frequency=660:duration=2",
  "-filter_complex",
  "[1:a][2:a][3:a]concat=n=3:v=0:a=1[a]",
  "-map",
  "0:v",
  "-map",
  "[a]",
  "-c:v",
  "libx264",
  "-pix_fmt",
  "yuv420p",
  "-g",
  "30",
  "-c:a",
  "aac",
  "-shortest",
  PAUSE_CLIP,
])

const probe = (file) =>
  JSON.parse(
    execFileSync("ffprobe", [
      "-v",
      "error",
      "-show_entries",
      "format=duration:stream=codec_type,codec_name,width,height",
      "-of",
      "json",
      file,
    ]).toString(),
  )

// Start the dev server if it isn't already running.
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
    const ok = await fetch("http://localhost:5173/")
      .then((r) => r.ok)
      .catch(() => false)
    if (ok) break
  }
}

const results = []
const check = (label, cond, extra = "") => {
  results.push(!!cond)
  console.log(`${cond ? "PASS" : "FAIL"} - ${label}${extra ? ` (${extra})` : ""}`)
}

const browser = await chromium.launch()
const page = await browser.newPage({
  viewport: { width: 1280, height: 900 },
  acceptDownloads: true,
})
const errors = []
page.on("console", (m) => m.type() === "error" && errors.push(m.text()))
page.on("pageerror", (e) => errors.push(String(e)))
page.setDefaultTimeout(180_000)

await page.goto("http://localhost:5173/#video", { waitUntil: "networkidle" })
check("video page renders", await page.getByText("Wimp Video").isVisible())
check("page is cross-origin isolated", await page.evaluate(() => self.crossOriginIsolated))
check(
  "SharedArrayBuffer is available",
  await page.evaluate(() => typeof SharedArrayBuffer !== "undefined"),
)

// ---- load the clip ---------------------------------------------------------
await page.locator('input[type="file"][accept="video/*"]').setInputFiles(CLIP)
await page.waitForFunction(() => {
  const el = document.querySelector('input[aria-label="Scrub"]')
  return el && Number(el.getAttribute("max")) > 1
})
check("duration read from video element", true)

// ---- scene detection: proves the filter string survives ffmpeg's parser ---
await page.getByRole("button", { name: "Detect scenes" }).click()
await page.waitForFunction(() => !document.body.innerText.match(/Finding scene changes/))
const detected = await page.locator("text=/\\d+ cut\\(s\\)/").innerText()
const cutCount = Number(detected.match(/(\d+)/)[1])
check("detect scenes found the red->blue cut", cutCount >= 1, `${cutCount} cuts`)
await page.getByRole("button", { name: "Clear cuts" }).click()

// ---- manual cuts on keyframes so copy-mode durations are exact ------------
const seek = async (t) => {
  await page.locator('input[aria-label="Scrub"]').evaluate((el, v) => {
    el.value = String(v)
    el.dispatchEvent(new Event("input", { bubbles: true }))
  }, t)
  await page.getByRole("button", { name: "Cut at playhead" }).click()
}
await seek(2)
await seek(4)
check("two manual cuts -> three sections", (await page.locator("text=/^#\\d/").count()) === 3)

// ---- project save / load ---------------------------------------------------
const [projectDownload] = await Promise.all([
  page.waitForEvent("download"),
  page.getByRole("button", { name: "Save project" }).click(),
])
const projectPath = join(OUT, "project.json")
await projectDownload.saveAs(projectPath)
const project = JSON.parse(readFileSync(projectPath, "utf8"))
check("project saved the cuts", project.cuts.length === 2, `${project.cuts.length} cuts`)

await page.getByRole("button", { name: "Clear cuts" }).click()
check("cuts cleared before loading the project", (await page.locator("text=/^#\\d/").count()) === 1)
await page.locator('input[type="file"][accept="application/json,.json"]').setInputFiles(projectPath)
await page.waitForFunction(() => (document.body.innerText.match(/^#\d/gm) ?? []).length === 3)
check("project restored the cuts", (await page.locator("text=/^#\\d/").count()) === 3)

// ---- one-shot sound snippet ------------------------------------------------
await page.getByRole("button", { name: /Add at/ }).click()
check("sound snippet cue added", await page.getByText("1 snippet(s)").isVisible())

// ---- audio calibration in the UI -------------------------------------------
await page.getByRole("button", { name: "Calibrate" }).click()
await page.waitForFunction(() => /LUFS · peak/.test(document.body.innerText))
check("audio calibration shows measurements", true)

const download = async (trigger, name) => {
  const [dl] = await Promise.all([page.waitForEvent("download"), trigger()])
  const path = join(OUT, name)
  await dl.saveAs(path)
  return path
}

// ---- full export without stills: lossless join ----------------------------
const joined = await download(
  () => page.getByRole("button", { name: "Export full video" }).click(),
  "joined.mp4",
)
const joinedInfo = probe(joined)
check(
  "joined video is h264",
  joinedInfo.streams.some((s) => s.codec_name === "h264"),
)
check(
  "joined video keeps audio",
  joinedInfo.streams.some((s) => s.codec_type === "audio"),
)
check(
  "joined video is ~6s",
  Number(joinedInfo.format.duration) > 5.5 && Number(joinedInfo.format.duration) < 7,
  `${Number(joinedInfo.format.duration).toFixed(2)}s`,
)

// ---- insert a still -------------------------------------------------------
await page.getByRole("button", { name: "+ still after" }).first().click()
await page.locator('input[type="file"][accept="image/*"]').setInputFiles(STILL)
await page.getByText("Still", { exact: true }).waitFor()
await page.getByLabel("Seconds on screen").first().fill("2")
check("still inserted with 2s duration", true)

const thumbBefore = await page.locator("img").evaluateAll((els) => els.map((e) => e.src))

// ---- edit the still with the real image editor ---------------------------
await page.getByRole("button", { name: "Edit" }).click()
const canvas = page.locator('canvas[aria-label="Canvas for image editing"]')
await canvas.waitFor()
check("image editor mounted over the video page", true)

const box = await canvas.boundingBox()
await page.mouse.move(box.x + box.width / 2 - 40, box.y + box.height / 2)
await page.mouse.down()
await page.mouse.move(box.x + box.width / 2 + 40, box.y + box.height / 2, { steps: 12 })
await page.mouse.up()
await delay(200)
await page.getByRole("button", { name: "Use image" }).click()
await page.waitForFunction(
  () => !document.querySelector('canvas[aria-label="Canvas for image editing"]'),
)
const thumbAfter = await page.locator("img").evaluateAll((els) => els.map((e) => e.src))
check(
  "edited still replaced the thumbnail blob",
  JSON.stringify(thumbBefore) !== JSON.stringify(thumbAfter),
)

// ---- full export with a still: re-encode path ----------------------------
const withStill = await download(
  () => page.getByRole("button", { name: "Export full video" }).click(),
  "with-still.mp4",
)
const stillInfo = probe(withStill)
check(
  "still export is h264",
  stillInfo.streams.some((s) => s.codec_name === "h264"),
)
check(
  "still export keeps audio",
  stillInfo.streams.some((s) => s.codec_type === "audio"),
)
check(
  "still export is ~8s (6s + 2s slide)",
  Number(stillInfo.format.duration) > 7.4 && Number(stillInfo.format.duration) < 8.8,
  `${Number(stillInfo.format.duration).toFixed(2)}s`,
)

// ---- export sections -----------------------------------------------------
const sectionPaths = []
const saves = []
page.on("download", (dl) => {
  const path = join(OUT, `section-${sectionPaths.length + 1}.mp4`)
  sectionPaths.push(path)
  saves.push(dl.saveAs(path))
})
await page.getByRole("button", { name: "Export sections" }).click()
await page.waitForFunction(() => !document.body.innerText.match(/Exporting sections/))
await delay(3000)
await Promise.allSettled(saves)
check("three section files downloaded", sectionPaths.length === 3, `${sectionPaths.length}`)
if (sectionPaths.length === 3) {
  const durs = sectionPaths.map((f) => Number(probe(f).format.duration))
  check(
    "sections are ~2s each",
    durs.every((d) => d > 1.8 && d < 2.5),
    durs.map((d) => d.toFixed(2)).join(", "),
  )
}

check("no console/page errors", errors.length === 0, errors.slice(0, 3).join(" | "))

// ---- decode the exports back in the browser ------------------------------
const sample = async (file, times) => {
  const b64 = readFileSync(join(OUT, file)).toString("base64")
  await page.setContent(
    `<video id="v" muted playsinline preload="auto" src="data:video/mp4;base64,${b64}"></video>
     <canvas id="c" width="32" height="24"></canvas>`,
  )
  const meta = await page.evaluate(
    () =>
      new Promise((resolve, reject) => {
        const v = document.getElementById("v")
        const done = () => resolve({ w: v.videoWidth, h: v.videoHeight, d: v.duration })
        if (v.readyState >= 2) return done()
        v.onloadeddata = done
        v.onerror = () => reject(new Error(`decode error: ${v.error?.message}`))
      }),
  )
  const pixels = []
  for (const t of times) {
    pixels.push(
      await page.evaluate(
        (at) =>
          new Promise((resolve) => {
            const v = document.getElementById("v")
            const c = document.getElementById("c")
            const ctx = c.getContext("2d")
            v.onseeked = () => {
              ctx.drawImage(v, 0, 0, c.width, c.height)
              const d = ctx.getImageData(0, 0, c.width, c.height).data
              let r = 0,
                g = 0,
                b = 0
              for (let i = 0; i < d.length; i += 4) {
                r += d[i]
                g += d[i + 1]
                b += d[i + 2]
              }
              const n = d.length / 4
              resolve([Math.round(r / n), Math.round(g / n), Math.round(b / n)])
            }
            v.currentTime = at
          }),
        t,
      ),
    )
  }
  return { meta, pixels }
}

const hue = ([r, g, b]) =>
  r > 180 && g < 80 && b < 80
    ? "red"
    : b > 150 && r < 80
      ? "blue"
      : g > 80 && r < 120
        ? "green"
        : "?"

const j = await sample("joined.mp4", [1, 5])
check("joined.mp4 decodes", j.meta.w === 320 && j.meta.h === 240, `${j.meta.w}x${j.meta.h}`)
check("joined 1s is the red scene", hue(j.pixels[0]) === "red", j.pixels[0].join(","))
check("joined 5s is the blue scene", hue(j.pixels[1]) === "blue", j.pixels[1].join(","))

const s = await sample("with-still.mp4", [1, 3, 7])
check("with-still.mp4 decodes", s.meta.w === 320, `${s.meta.w}x${s.meta.h}`)
check("with-still 1s is video (red)", hue(s.pixels[0]) === "red", s.pixels[0].join(","))
check("with-still 3s is the green still", hue(s.pixels[1]) === "green", s.pixels[1].join(","))
check("with-still 7s is the last scene (blue)", hue(s.pixels[2]) === "blue", s.pixels[2].join(","))

for (const [name, expect] of [
  ["section-1.mp4", "red"],
  ["section-3.mp4", "blue"],
]) {
  const one = await sample(name, [1])
  check(`${name} decodes standalone`, one.meta.w === 320, `${one.meta.w}x${one.meta.h}`)
  check(`${name} opens on ${expect}`, hue(one.pixels[0]) === expect, one.pixels[0].join(","))
}

// ---- audio filters, pause removal, burned captions (no ASR) ---------------
const toBase64 = (path) => readFileSync(path).toString("base64")

const meanVolume = (file) => {
  const run = spawnSync(
    "ffmpeg",
    ["-hide_banner", "-i", file, "-af", "volumedetect", "-f", "null", "-"],
    { encoding: "utf8" },
  )
  const match = /mean_volume:\s*(-?[\d.]+) dB/.exec(run.stderr ?? "")
  return match ? Number(match[1]) : NaN
}

const loudness = (file) => {
  const run = spawnSync(
    "ffmpeg",
    ["-hide_banner", "-i", file, "-af", "ebur128=peak=true", "-f", "null", "-"],
    { encoding: "utf8" },
  )
  const text = run.stderr ?? ""
  const integrated = [...text.matchAll(/I:\s*(-?[\d.]+) LUFS/g)].at(-1)?.[1]
  const peak = [...text.matchAll(/Peak:\s*(-?[\d.]+) dBFS/g)].at(-1)?.[1]
  return { i: Number(integrated), peak: Number(peak) }
}

await page.goto("http://localhost:5173/#video", { waitUntil: "networkidle" })

const audioRun = await page.evaluate(async (b64) => {
  const { exportVideo } = await import("/src/video/cutter.ts")
  const { analyzeAudio } = await import("/src/video/calibrate.ts")
  const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))
  const file = new File([bytes], "clip.mp4", { type: "video/mp4" })
  const calibration = await analyzeAudio(file)
  const blob = await exportVideo(file, [{ kind: "video", start: 0, end: 6 }], {
    audio: {
      denoise: 2,
      preset: "podcast",
      strength: "medium",
      roomTamer: true,
      gate: true,
      highpass: true,
      mudCut: true,
      compressor: true,
      serial: true,
      deEsser: true,
      presence: true,
      air: true,
      saturation: true,
      loudness: "-14",
    },
    calibration,
  })
  const out = new Uint8Array(await blob.arrayBuffer())
  let binary = ""
  for (let i = 0; i < out.length; i += 0x8000) {
    binary += String.fromCharCode(...out.subarray(i, i + 0x8000))
  }
  return { b64: btoa(binary), calibration }
}, toBase64(CLIP))
check(
  "audio calibration measured loudness",
  Number.isFinite(audioRun.calibration.inputI) && audioRun.calibration.inputI < 0,
  `${audioRun.calibration.inputI} LUFS`,
)
writeFileSync(join(OUT, "audio.mp4"), Buffer.from(audioRun.b64, "base64"))
const audioInfo = probe(join(OUT, "audio.mp4"))
check(
  "audio export keeps h264 video",
  audioInfo.streams.some((s) => s.codec_name === "h264"),
)
check(
  "audio export keeps audio",
  audioInfo.streams.some((s) => s.codec_type === "audio"),
)
check(
  "audio export is ~6s",
  Number(audioInfo.format.duration) > 5.5 && Number(audioInfo.format.duration) < 7,
  `${Number(audioInfo.format.duration).toFixed(2)}s`,
)
const before = meanVolume(CLIP)
const after = meanVolume(join(OUT, "audio.mp4"))
check(
  "voice chain changed the level",
  Number.isFinite(before) && Number.isFinite(after) && after > before + 1.5,
  `${before.toFixed(1)} -> ${after.toFixed(1)} dB`,
)

const measured = loudness(join(OUT, "audio.mp4"))
check("podcast chain reaches -14 LUFS", Math.abs(measured.i + 14) < 1.5, `${measured.i} LUFS`)
check("true peak stays below -1 dB", measured.peak <= -1, `${measured.peak} dBFS`)

const verticalB64 = await page.evaluate(async (b64) => {
  const { exportVideo } = await import("/src/video/cutter.ts")
  const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))
  const file = new File([bytes], "clip.mp4", { type: "video/mp4" })
  const blob = await exportVideo(file, [{ kind: "video", start: 0, end: 2 }], {
    output: { height: 720, crf: 23, vertical: true },
  })
  const out = new Uint8Array(await blob.arrayBuffer())
  let binary = ""
  for (let i = 0; i < out.length; i += 0x8000) {
    binary += String.fromCharCode(...out.subarray(i, i + 0x8000))
  }
  return btoa(binary)
}, toBase64(CLIP))
writeFileSync(join(OUT, "vertical.mp4"), Buffer.from(verticalB64, "base64"))
const verticalInfo = probe(join(OUT, "vertical.mp4"))
const verticalVideo = verticalInfo.streams.find((s) => s.codec_type === "video")
check(
  "vertical export is 406x720",
  verticalVideo?.width === 406 && verticalVideo?.height === 720,
  `${verticalVideo?.width}x${verticalVideo?.height}`,
)

const fxB64 = await page.evaluate(async (b64) => {
  const { exportVideo } = await import("/src/video/cutter.ts")
  const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))
  const file = new File([bytes], "clip.mp4", { type: "video/mp4" })
  const blob = await exportVideo(file, [{ kind: "video", start: 0, end: 2 }], {
    effects: {
      motion: "punch",
      mood: "noir",
      sound: "drone",
      sfx: [{ id: "a", at: 0.2, preset: "whoosh" }],
    },
  })
  const out = new Uint8Array(await blob.arrayBuffer())
  let binary = ""
  for (let i = 0; i < out.length; i += 0x8000) {
    binary += String.fromCharCode(...out.subarray(i, i + 0x8000))
  }
  return btoa(binary)
}, toBase64(CLIP))
writeFileSync(join(OUT, "effects.mp4"), Buffer.from(fxB64, "base64"))
const fxInfo = probe(join(OUT, "effects.mp4"))
check(
  "effects export keeps audio",
  fxInfo.streams.some((s) => s.codec_type === "audio"),
)
check(
  "effects export is ~2s",
  Number(fxInfo.format.duration) > 1.7 && Number(fxInfo.format.duration) < 2.4,
  `${Number(fxInfo.format.duration).toFixed(2)}s`,
)
const fx = await sample("effects.mp4", [1])
const [fr, fg, fb] = fx.pixels[0]
check(
  "noir desaturates the frame",
  Math.abs(fr - fg) < 12 && Math.abs(fg - fb) < 12,
  fx.pixels[0].join(","),
)

const pause = await page.evaluate(async (b64) => {
  const { findPauses } = await import("/src/video/speech.ts")
  const { exportVideo } = await import("/src/video/cutter.ts")
  const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))
  const file = new File([bytes], "pauses.mp4", { type: "video/mp4" })
  const pauses = await findPauses(file, 0.5)
  const blob = await exportVideo(file, [{ kind: "video", start: 0, end: 6 }], { removed: pauses })
  const out = new Uint8Array(await blob.arrayBuffer())
  let binary = ""
  for (let i = 0; i < out.length; i += 0x8000) {
    binary += String.fromCharCode(...out.subarray(i, i + 0x8000))
  }
  return { pauses, b64: btoa(binary) }
}, toBase64(PAUSE_CLIP))
check("silence detection found the pause", pause.pauses.length === 1, JSON.stringify(pause.pauses))
writeFileSync(join(OUT, "pauses.mp4"), Buffer.from(pause.b64, "base64"))
const pauseInfo = probe(join(OUT, "pauses.mp4"))
check(
  "pause removal shortens the clip to ~4s",
  Number(pauseInfo.format.duration) > 3.6 && Number(pauseInfo.format.duration) < 4.5,
  `${Number(pauseInfo.format.duration).toFixed(2)}s`,
)
check(
  "pause export keeps audio",
  pauseInfo.streams.some((s) => s.codec_type === "audio"),
)

const captionB64 = await page.evaluate(async (b64) => {
  const { exportVideo } = await import("/src/video/cutter.ts")
  const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))
  const file = new File([bytes], "clip.mp4", { type: "video/mp4" })
  const blob = await exportVideo(file, [{ kind: "video", start: 0, end: 2 }], {
    captions: [{ text: "HELLO WIMP", start: 0.2, end: 1.8 }],
  })
  const out = new Uint8Array(await blob.arrayBuffer())
  let binary = ""
  for (let i = 0; i < out.length; i += 0x8000) {
    binary += String.fromCharCode(...out.subarray(i, i + 0x8000))
  }
  return btoa(binary)
}, toBase64(CLIP))
writeFileSync(join(OUT, "captions.mp4"), Buffer.from(captionB64, "base64"))

// Decode the caption export and count near-white pixels in the lower third.
await page.setContent(
  `<video id="v" muted playsinline preload="auto" src="data:video/mp4;base64,${captionB64}"></video>
   <canvas id="c" width="320" height="240"></canvas>`,
)
const white = await page.evaluate(
  () =>
    new Promise((resolve, reject) => {
      const v = document.getElementById("v")
      const c = document.getElementById("c")
      const ctx = c.getContext("2d")
      const done = () => {
        v.currentTime = 1
        v.onseeked = () => {
          ctx.drawImage(v, 0, 0, c.width, c.height)
          const d = ctx.getImageData(0, 170, c.width, 70).data
          let count = 0
          for (let i = 0; i < d.length; i += 4) {
            if (d[i] > 200 && d[i + 1] > 200 && d[i + 2] > 200) count++
          }
          resolve(count)
        }
      }
      if (v.readyState >= 2) done()
      else {
        v.onloadeddata = done
        v.onerror = () => reject(new Error(`decode error: ${v.error?.message}`))
      }
    }),
)
check("burned captions paint white pixels", white > 20, `${white} px`)
const captionInfo = probe(join(OUT, "captions.mp4"))
check(
  "caption export is ~2s",
  Number(captionInfo.format.duration) > 1.7 && Number(captionInfo.format.duration) < 2.4,
  `${Number(captionInfo.format.duration).toFixed(2)}s`,
)

check("no errors from audio/caption exports", errors.length === 0, errors.slice(0, 3).join(" | "))

// ---- the two routes link to each other -----------------------------------
await page.goto("http://localhost:5173/", { waitUntil: "networkidle" })
const videoLink = page.getByRole("link", { name: "Video" })
check("image editor exposes the video link", await videoLink.isVisible())
await videoLink.click()
await page.getByText("Wimp Video").waitFor()
check("that link reaches #video", page.url().endsWith("#video"))

await page.getByRole("link", { name: "Image" }).click()
await page.locator('canvas[aria-label="Canvas for image editing"]').waitFor()
check("video page links back to the editor", true)

await browser.close()
if (server) server.kill()

const failed = results.filter((r) => !r).length
console.log(`\n${results.length - failed}/${results.length} passed`)
process.exit(failed ? 1 : 0)
