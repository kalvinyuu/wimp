import { db } from "../auth"
import { wimpAssets, and, eq, desc, type WimpAsset } from "@shopg41/db"
import { putObject, wimpKey } from "./r2"

export interface CreateAssetInput {
  tenantId: number
  userId?: string | null
  mime: string
  bytes: Uint8Array
  name?: string | null
  description?: string | null
  width?: number
  height?: number
  projectData?: unknown
}

/** Upload bytes to R2 and record the asset row. */
export async function createAsset(input: CreateAssetInput): Promise<WimpAsset> {
  const key = wimpKey(input.tenantId, input.mime)
  const url = await putObject(key, input.bytes, input.mime)
  const [row] = await db
    .insert(wimpAssets)
    .values({
      tenantId: input.tenantId,
      userId: input.userId ?? null,
      key,
      url,
      name: input.name ?? null,
      mime: input.mime,
      width: input.width ?? 0,
      height: input.height ?? 0,
      size: input.bytes.length,
      description: input.description ?? null,
      projectData: input.projectData ?? null,
    })
    .returning()
  return row
}

export function getAsset(tenantId: number, id: number): Promise<WimpAsset | undefined> {
  return db
    .select()
    .from(wimpAssets)
    .where(and(eq(wimpAssets.id, id), eq(wimpAssets.tenantId, tenantId)))
    .limit(1)
    .then((rows) => rows[0])
}

export function listAssets(tenantId: number): Promise<WimpAsset[]> {
  return db
    .select()
    .from(wimpAssets)
    .where(eq(wimpAssets.tenantId, tenantId))
    .orderBy(desc(wimpAssets.createdAt))
}
