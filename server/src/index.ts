import { Hono } from "hono"
import { serveStatic } from "hono/bun"
import { assertTenantRoleScoped } from "@shopg41/db"
import { auth } from "./auth"
import { meRoute } from "./routes/me"
import { assetRoutes } from "./routes/assets"
import { processRoutes } from "./routes/process"
import { aiRoutes } from "./ai/routes"

// Startup proof that tenant data is not reachable unscoped. This service keeps
// its own tenant filter (`tenantIdForUser`) and connects as the owner role, so
// today this warns instead of failing; point TENANT_DATABASE_URL at a non-owner
// role and set RLS_ENFORCE=1 to make it a hard gate.
await assertTenantRoleScoped()

const app = new Hono()

app.get("/api/health", (c) => c.json({ ok: true }))
app.on(["POST", "GET"], "/api/auth/**", (c) => auth.handler(c.req.raw))

app.route("/api", meRoute)
app.route("/api", assetRoutes)
app.route("/api", processRoutes)
app.route("/api", aiRoutes)

const demoDist = new URL("../demo/dist", import.meta.url).pathname

app.use("*", async (c, next) => {
  if (c.req.path.startsWith("/api")) return next()
  return serveStatic({ root: demoDist })(c, next)
})

app.get("*", async (c, next) => {
  if (c.req.path.startsWith("/api")) return next()
  return serveStatic({ path: `${demoDist}/index.html` })(c, next)
})

export { app }

export default {
  port: Number(process.env.PORT ?? 3000),
  fetch: app.fetch,
}
