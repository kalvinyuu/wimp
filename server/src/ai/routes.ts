import { Hono, type Context } from "hono"
import { requireAuth } from "../middleware/require-auth"
import { tenantScope, scopedTenantId, type TenantContextVars } from "../middleware/tenant-scope"
import { createAsset, getAsset } from "../lib/assets"
import { getObjectBytes } from "../lib/r2"
import { generateContent, type GeminiImage } from "./gemini"
import { IMAGE_MODEL, TEXT_MODEL, imageCostUsd, textCostUsd } from "./pricing"
import { meterAiUsage } from "./meter"
import { describePrompt, editPrompt } from "./prompts"
import { db } from "../auth"
import { wimpAssets, eq } from "@shopg41/db"

type Env = { Variables: TenantContextVars }
type Ctx = Context<Env>

export const aiRoutes = new Hono<Env>()

// Same contract as the asset routes: resolve the workspace once, then run the
// handler inside withTenant so RLS filters every query it makes.
aiRoutes.use("*", requireAuth, tenantScope)

function bytesFromBase64(data: string): Uint8Array {
  return new Uint8Array(Buffer.from(data, "base64"))
}

function toBase64(bytes: Uint8Array): string {
  return Buffer.from(bytes).toString("base64")
}

function requireTenant(c: Ctx): number | null {
  return scopedTenantId(c)
}

function pickImage(images: GeminiImage[]): GeminiImage {
  const image = images[0]
  if (!image) throw new Error("Gemini returned no image")
  return image
}

/** Prompt → generated image, stored as a new asset. */
aiRoutes.post("/ai/generate", async (c) => {
  const body = await c.req.json<{ prompt?: string; model?: string }>()
  const prompt = body.prompt?.trim()
  if (!prompt) return c.json({ error: "prompt is required" }, 400)

  const tenantId = requireTenant(c)
  if (!tenantId) return c.json({ error: "No workspace for user" }, 400)

  const model = body.model || IMAGE_MODEL
  const result = await generateContent({
    model,
    parts: [{ text: prompt }],
    imageOut: true,
  })
  const image = pickImage(result.images)

  const asset = await createAsset({
    tenantId,
    userId: c.get("user").id,
    mime: image.mimeType,
    bytes: bytesFromBase64(image.data),
    name: prompt.slice(0, 120),
    description: result.text || null,
  })

  await meterAiUsage(tenantId, {
    costUsd: imageCostUsd(model, {
      imageCount: result.images.length,
      promptTokens: result.usage.promptTokens,
    }),
    promptTokens: result.usage.promptTokens,
    completionTokens: result.usage.completionTokens,
    totalTokens: result.usage.totalTokens,
  })

  return c.json({ asset })
})

/** Existing asset + instruction → edited image, stored as a new asset. */
aiRoutes.post("/ai/edit", async (c) => {
  const body = await c.req.json<{
    assetId?: number
    prompt?: string
    model?: string
  }>()
  const prompt = body.prompt?.trim()
  if (!body.assetId || !prompt) {
    return c.json({ error: "assetId and prompt are required" }, 400)
  }

  const tenantId = requireTenant(c)
  if (!tenantId) return c.json({ error: "No workspace for user" }, 400)

  const source = await getAsset(tenantId, body.assetId)
  if (!source) return c.json({ error: "Asset not found" }, 404)

  const model = body.model || IMAGE_MODEL
  const result = await generateContent({
    model,
    parts: [
      { text: editPrompt(prompt) },
      {
        inlineData: {
          mimeType: source.mime,
          data: toBase64(await getObjectBytes(source.key)),
        },
      },
    ],
    imageOut: true,
  })
  const image = pickImage(result.images)

  const asset = await createAsset({
    tenantId,
    userId: c.get("user").id,
    mime: image.mimeType,
    bytes: bytesFromBase64(image.data),
    name: source.name ? `${source.name} (edited)` : prompt.slice(0, 120),
    description: source.description,
  })

  await meterAiUsage(tenantId, {
    costUsd: imageCostUsd(model, {
      imageCount: result.images.length,
      promptTokens: result.usage.promptTokens,
    }),
    promptTokens: result.usage.promptTokens,
    completionTokens: result.usage.completionTokens,
    totalTokens: result.usage.totalTokens,
  })

  return c.json({ asset })
})

/** Existing asset → generated alt text/caption, saved on the asset row. */
aiRoutes.post("/ai/describe", async (c) => {
  const body = await c.req.json<{ assetId?: number; model?: string }>()
  if (!body.assetId) return c.json({ error: "assetId is required" }, 400)

  const tenantId = requireTenant(c)
  if (!tenantId) return c.json({ error: "No workspace for user" }, 400)

  const asset = await getAsset(tenantId, body.assetId)
  if (!asset) return c.json({ error: "Asset not found" }, 404)

  const model = body.model || TEXT_MODEL
  const result = await generateContent({
    model,
    parts: [
      { text: describePrompt() },
      {
        inlineData: {
          mimeType: asset.mime,
          data: toBase64(await getObjectBytes(asset.key)),
        },
      },
    ],
  })

  const description = result.text || asset.description
  await db
    .update(wimpAssets)
    .set({ description, updatedAt: new Date() })
    .where(eq(wimpAssets.id, asset.id))

  await meterAiUsage(tenantId, {
    costUsd: textCostUsd(model, {
      promptTokens: result.usage.promptTokens,
      completionTokens: result.usage.completionTokens,
    }),
    promptTokens: result.usage.promptTokens,
    completionTokens: result.usage.completionTokens,
    totalTokens: result.usage.totalTokens,
  })

  return c.json({ id: asset.id, description })
})
