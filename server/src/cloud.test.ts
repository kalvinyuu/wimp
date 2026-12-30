import { beforeAll, describe, expect, it } from "bun:test"
import type { Hono } from "hono"

process.env.DATABASE_URL =
  process.env.DATABASE_URL ?? "postgresql://postgres:password@localhost:5433/shopg41"
process.env.BETTER_AUTH_SECRET = "test-secret-at-least-32-characters-long"
process.env.BETTER_AUTH_URL = "http://localhost:3000"
process.env.NODE_ENV = "test"
process.env.ENDPOINT = process.env.ENDPOINT ?? "http://localhost:9000"
process.env.BUCKET_IMAGES = process.env.BUCKET_IMAGES ?? "test-bucket"
process.env.PUBLIC_IMAGE_URL = process.env.PUBLIC_IMAGE_URL ?? "https://img.test"
process.env.ADMIN_ACCESS_KEY_ID = process.env.ADMIN_ACCESS_KEY_ID ?? "test"
process.env.ADMIN_SECRET_ACCESS_KEY = process.env.ADMIN_SECRET_ACCESS_KEY ?? "test"
process.env.GEMINI_API_KEY = process.env.GEMINI_API_KEY ?? "test-key"

let app: Hono
let cookie: string

const BASE = "/api"

beforeAll(async () => {
  const mod = await import("./index")
  app = mod.app

  const email = `wimp-${Date.now()}@example.com`
  const res = await app.request(`${BASE}/auth/sign-up/email`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      name: "Wimp User",
      email,
      password: "super-secret-pass",
    }),
  })
  cookie = res.headers.get("set-cookie")!
})

describe("cloud assets", () => {
  it("rejects listing without a session", async () => {
    const res = await app.request(`${BASE}/assets`)
    expect(res.status).toBe(401)
  })

  it("rejects upload without a session", async () => {
    const res = await app.request(`${BASE}/assets`, { method: "POST" })
    expect(res.status).toBe(401)
  })

  it("rejects an unsupported file type", async () => {
    const form = new FormData()
    form.append("file", new File(["hello"], "note.txt", { type: "text/plain" }))
    const res = await app.request(`${BASE}/assets`, {
      method: "POST",
      headers: { cookie },
      body: form,
    })
    expect(res.status).toBe(415)
  })
})

describe("ai routes", () => {
  it("requires a prompt to generate", async () => {
    const res = await app.request(`${BASE}/ai/generate`, {
      method: "POST",
      headers: { cookie, "content-type": "application/json" },
      body: JSON.stringify({}),
    })
    expect(res.status).toBe(400)
  })

  it("requires an assetId to describe", async () => {
    const res = await app.request(`${BASE}/ai/describe`, {
      method: "POST",
      headers: { cookie, "content-type": "application/json" },
      body: JSON.stringify({}),
    })
    expect(res.status).toBe(400)
  })
})

describe("gemini parsing", () => {
  it("extracts image parts and usage", async () => {
    const { parseGeminiResult } = await import("./ai/gemini")
    const parsed = parseGeminiResult({
      candidates: [
        {
          content: {
            parts: [
              { text: "here you go" },
              { inlineData: { mimeType: "image/png", data: "AAAA" } },
            ],
          },
        },
      ],
      usageMetadata: {
        promptTokenCount: 12,
        candidatesTokenCount: 1290,
        totalTokenCount: 1302,
      },
    })
    expect(parsed.text).toBe("here you go")
    expect(parsed.images).toEqual([{ mimeType: "image/png", data: "AAAA" }])
    expect(parsed.usage.totalTokens).toBe(1302)
  })
})
