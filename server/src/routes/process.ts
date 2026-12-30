import { Hono } from "hono"
import type { ContentfulStatusCode } from "hono/utils/http-status"
import { requireAuth, type AuthContextVars } from "../middleware/require-auth"

type Env = { Variables: AuthContextVars }

/**
 * Stateless worker (see `wimp/rust`). Deliberately reached over localhost: the
 * worker is unauthenticated, so it must never be exposed publicly.
 */
const PROCESSOR_URL = (process.env.WIMP_RUST_URL ?? "http://127.0.0.1:8790").replace(/\/$/, "")

export const processRoutes = new Hono<Env>()

// Auth is required even though this route reads no tenant data: without it this
// is an open image-transcoding endpoint. `tenantScope` is intentionally NOT
// applied — the worker is stateless and this route touches no rows.
processRoutes.use("*", requireAuth)

/**
 * `POST /api/process?format=webp&quality=80&max_width=1600`
 * Body: the encoded image. Response: the encoded result, plus `X-Wimp-*`
 * headers describing it.
 *
 * Deliberately a thin byte pipe: no DB, no R2, no tenant scoping. That keeps the
 * Rust side a pure function and keeps RLS in one place (the Hono handlers that
 * do touch rows).
 */
processRoutes.post("/process", async (c) => {
  const body = await c.req.arrayBuffer()
  if (body.byteLength === 0) return c.json({ error: "empty body" }, 400)

  const source = c.req.header("content-type") ?? "application/octet-stream"
  const query = new URL(c.req.url).searchParams.toString()

  let upstream: Response
  try {
    upstream = await fetch(`${PROCESSOR_URL}/process${query ? `?${query}` : ""}`, {
      method: "POST",
      headers: { "content-type": source },
      body,
      signal: AbortSignal.timeout(120_000),
    })
  } catch {
    // Optional infrastructure: callers fall back to the local canvas encoder (or
    // the WASM background remover) rather than failing the feature outright.
    return c.json({ error: "image processor unavailable" }, 503)
  }

  if (!upstream.ok) {
    const detail = await upstream.text().catch(() => "")
    const status = upstream.status >= 400 && upstream.status <= 599 ? upstream.status : 502
    return c.json(
      { error: detail || `processor failed (${upstream.status})` },
      status as ContentfulStatusCode,
    )
  }

  const out = await upstream.arrayBuffer()
  c.header("content-type", upstream.headers.get("content-type") ?? "application/octet-stream")
  c.header("cache-control", "no-store")
  for (const name of ["x-wimp-format", "x-wimp-width", "x-wimp-height", "x-wimp-source-format"]) {
    const value = upstream.headers.get(name)
    if (value) c.header(name, value)
  }
  return c.body(out)
})
