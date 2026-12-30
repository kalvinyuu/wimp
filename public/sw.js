// wimp's offline shell. Hashed JS/CSS are runtime-cached; the multi-megabyte
// wasm cores are deliberately left to the browser's HTTP cache.
const VERSION = "wimp-2026-12-01"
const SHELL = new URL("./", self.location).href

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(VERSION)
      .then((cache) => cache.addAll([SHELL, new URL("manifest.webmanifest", self.location).href]))
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== VERSION).map((key) => caches.delete(key))),
      )
      .then(() => self.clients.claim()),
  )
})

const put = (request, response) => {
  const copy = response.clone()
  caches
    .open(VERSION)
    .then((cache) => cache.put(request, copy))
    .catch(() => undefined)
}

self.addEventListener("fetch", (event) => {
  const request = event.request
  if (request.method !== "GET") return

  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return
  if (url.pathname.endsWith(".wasm")) return

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          put(request, response)
          return response
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match(SHELL))),
    )
    return
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response.ok) put(request, response)
          return response
        })
        .catch(() => cached)
      return cached || network
    }),
  )
})
