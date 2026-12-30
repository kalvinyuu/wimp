import { Hono, type Context } from "hono"
import { requireAuth } from "../middleware/require-auth"
import { tenantScope, scopedTenantId, type TenantContextVars } from "../middleware/tenant-scope"
import { createAsset, getAsset, listAssets } from "../lib/assets"
import { ALLOWED_FILE_TYPES, MAX_FILE_SIZE, deleteObject } from "../lib/r2"
import { db } from "../auth"
import { wimpAssets, eq } from "@shopg41/db"

type Env = { Variables: TenantContextVars }
type Ctx = Context<Env>

export const assetRoutes = new Hono<Env>()

// Resolve the workspace once per request and scope the rest of it to that
// tenant, so RLS applies to every wimp_assets query below.
assetRoutes.use("*", requireAuth, tenantScope)

function requireTenant(c: Ctx): number | null {
  return scopedTenantId(c)
}

/** Multipart upload → R2 + wimp_assets row. */
assetRoutes.post("/assets", async (c) => {
  const tenantId = requireTenant(c)
  if (!tenantId) return c.json({ error: "No workspace for user" }, 400)

  const form = await c.req.formData()
  const file = form.get("file")
  if (!(file instanceof File)) {
    return c.json({ error: "file is required" }, 400)
  }
  if (!ALLOWED_FILE_TYPES.includes(file.type)) {
    return c.json({ error: `Unsupported type: ${file.type}` }, 415)
  }
  if (file.size > MAX_FILE_SIZE) {
    return c.json({ error: "File too large (max 50MB)" }, 413)
  }

  const bytes = new Uint8Array(await file.arrayBuffer())
  const asset = await createAsset({
    tenantId,
    userId: c.get("user").id,
    mime: file.type,
    bytes,
    name: (form.get("name") as string) || file.name,
    width: Number(form.get("width")) || 0,
    height: Number(form.get("height")) || 0,
  })

  return c.json({ asset }, 201)
})

assetRoutes.get("/assets", async (c) => {
  const tenantId = requireTenant(c)
  if (!tenantId) return c.json({ assets: [] })
  return c.json({ assets: await listAssets(tenantId) })
})

assetRoutes.delete("/assets/:id", async (c) => {
  const tenantId = requireTenant(c)
  if (!tenantId) return c.json({ error: "No workspace for user" }, 400)

  const id = Number(c.req.param("id"))
  const asset = await getAsset(tenantId, id)
  if (!asset) return c.json({ error: "Asset not found" }, 404)

  await deleteObject(asset.key)
  await db.delete(wimpAssets).where(eq(wimpAssets.id, asset.id))
  return c.json({ ok: true })
})
