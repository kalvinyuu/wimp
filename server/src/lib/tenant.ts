import { db } from "../auth"
import { eq, tenants } from "@shopg41/db"

/** A user's first tenant (provisioned at sign-up by @shopg41/auth). */
export async function tenantIdForUser(userId: string): Promise<number | null> {
  const rows = await db
    .select({ id: tenants.id })
    .from(tenants)
    .where(eq(tenants.userId, userId))
    .limit(1)
  return rows[0]?.id ?? null
}
