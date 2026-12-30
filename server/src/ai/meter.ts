import { db } from "../auth"
import { aiUsage, sql } from "@shopg41/db"

export interface AiUsageDelta {
  costUsd: number
  promptTokens: number
  completionTokens: number
  totalTokens: number
}

function startOfMonthUTC(now = new Date()): Date {
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1))
}

/**
 * Add a call's usage to the tenant's current-period row in `ai_usage`.
 * Metering only — no allowance gate yet (add one when billing lands).
 */
export async function meterAiUsage(tenantId: number, delta: AiUsageDelta): Promise<void> {
  const periodStart = startOfMonthUTC()
  await db
    .insert(aiUsage)
    .values({
      tenantId,
      periodStart,
      promptTokens: delta.promptTokens,
      completionTokens: delta.completionTokens,
      totalTokens: delta.totalTokens,
      costUsd: delta.costUsd,
    })
    .onConflictDoUpdate({
      target: [aiUsage.tenantId, aiUsage.periodStart],
      set: {
        promptTokens: sql`${aiUsage.promptTokens} + ${delta.promptTokens}`,
        completionTokens: sql`${aiUsage.completionTokens} + ${delta.completionTokens}`,
        totalTokens: sql`${aiUsage.totalTokens} + ${delta.totalTokens}`,
        costUsd: sql`${aiUsage.costUsd} + ${delta.costUsd}`,
        updatedAt: new Date(),
      },
    })
}
