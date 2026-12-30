import type { Context, Next } from "hono"
import { withTenant } from "@shopg41/db"
import { tenantIdForUser } from "../lib/tenant"
import type { AuthContextVars } from "./require-auth"

export type TenantContextVars = AuthContextVars & { tenantId: number | null }

/**
 * Resolves the caller's workspace once and runs the rest of the request inside
 * `withTenant`, so every `db.*` call the handler makes is filtered by Postgres
 * RLS rather than only by an explicit `tenant_id` predicate.
 *
 * Mount it after `requireAuth` on routes that touch tenant data. With
 * TENANT_DATABASE_URL pointing at a non-owner role this is enforced; without it
 * (the current box config) `withTenant` falls back to the owner connection, so
 * behaviour is unchanged apart from reusing the single lookup below.
 */
export const tenantScope = async (
  c: Context<{ Variables: TenantContextVars }>,
  next: Next,
): Promise<Response | void> => {
  const tenantId = await tenantIdForUser(c.get("user").id)
  c.set("tenantId", tenantId)
  if (tenantId === null) return next()
  return withTenant(tenantId, () => next())
}

/** The workspace resolved by `tenantScope` (null when the user has none). */
export function scopedTenantId(c: Context<{ Variables: TenantContextVars }>): number | null {
  return c.get("tenantId") ?? null
}
