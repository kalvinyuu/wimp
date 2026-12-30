import { MAX_MEDIA_SIZE } from "@shopg41/media"
import { deleteMedia, getMediaBytes, publicObjectUrl, putMedia } from "@shopg41/media"

export { extensionForMime, wimpKey } from "@shopg41/media"

export const ALLOWED_FILE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"]
export const MAX_FILE_SIZE = MAX_MEDIA_SIZE

export function urlForKey(key: string): string {
  return publicObjectUrl(key)
}

/** wimp's public bucket write, kept as the same call shape its routes use. */
export async function putObject(
  key: string,
  data: Uint8Array,
  contentType: string,
): Promise<string> {
  await putMedia({ bucket: "public", key, bytes: data, contentType })
  return publicObjectUrl(key)
}

export async function getObjectBytes(key: string): Promise<Uint8Array> {
  return getMediaBytes({ bucket: "public", key })
}

export async function deleteObject(key: string): Promise<void> {
  await deleteMedia({ bucket: "public", key })
}
