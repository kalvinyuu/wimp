import { beforeAll, describe, expect, it } from "bun:test"
import type { Hono } from "hono"

process.env.DATABASE_URL =
  process.env.DATABASE_URL ?? "postgresql://postgres:password@localhost:5433/shopg41"
process.env.BETTER_AUTH_SECRET = "test-secret-at-least-32-characters-long"
process.env.BETTER_AUTH_URL = "http://localhost:3000"
process.env.NODE_ENV = "test"

let app: Hono

const BASE = "/api"
const email = `ada-${Date.now()}@example.com`

beforeAll(async () => {
  const mod = await import("./index")
  app = mod.app
})

describe("auth flow", () => {
  it("GET /api/health returns ok", async () => {
    const res = await app.request(`${BASE}/health`)
    expect(res.status).toBe(200)
    expect(await res.json()).toEqual({ ok: true })
  })

  it("GET /api/me without a session returns 401", async () => {
    const res = await app.request(`${BASE}/me`)
    expect(res.status).toBe(401)
    expect(await res.json()).toHaveProperty("error")
  })

  it("signs up a new user", async () => {
    const res = await app.request(`${BASE}/auth/sign-up/email`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name: "Ada Lovelace",
        email,
        password: "super-secret-pass",
      }),
    })
    expect(res.status).toBe(200)
    const json = await res.json()
    expect(json.user.email).toBe(email)
    expect(json.user.id).toBeTruthy()
    expect(json.token).toBeTruthy()
  })

  it("rejects duplicate sign-up", async () => {
    const res = await app.request(`${BASE}/auth/sign-up/email`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name: "Ada Lovelace",
        email,
        password: "super-secret-pass",
      }),
    })
    expect(res.status).toBe(422)
  })

  it("signs in with credentials and gets a session", async () => {
    const res = await app.request(`${BASE}/auth/sign-in/email`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        email,
        password: "super-secret-pass",
      }),
    })
    expect(res.status).toBe(200)
    const cookie = res.headers.get("set-cookie")
    expect(cookie).toBeTruthy()

    const me = await app.request(`${BASE}/me`, {
      headers: { cookie: cookie! },
    })
    expect(me.status).toBe(200)
    const meJson = await me.json()
    expect(meJson.user.email).toBe(email)
    expect(meJson.session.id).toBeTruthy()
  })

  it("rejects a wrong password", async () => {
    const res = await app.request(`${BASE}/auth/sign-in/email`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        email,
        password: "wrong-password",
      }),
    })
    expect(res.status).toBe(401)
  })

  it("signs out and invalidates the session", async () => {
    const signIn = await app.request(`${BASE}/auth/sign-in/email`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        email,
        password: "super-secret-pass",
      }),
    })
    const cookie = signIn.headers.get("set-cookie")!

    const signOut = await app.request(`${BASE}/auth/sign-out`, {
      method: "POST",
      headers: { cookie },
    })
    expect(signOut.status).toBe(200)

    const me = await app.request(`${BASE}/me`, {
      headers: { cookie },
    })
    expect(me.status).toBe(401)
  })
})
