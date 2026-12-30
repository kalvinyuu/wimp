import { useCallback } from "preact/hooks"
import { useComputed, useSignal } from "@preact/signals"
import { queryClient, useQuery } from "@shopg41/ui"
import { Asset, deleteAssetApi, imageSize, listAssetsApi, uploadAssetApi } from "./api"

const ASSETS_KEY = ["assets"]

export function useAssets() {
  const query = useQuery<{ assets: Asset[] }>(() => ({
    queryKey: ASSETS_KEY,
    queryFn: () => listAssetsApi(),
  }))

  const localError = useSignal<string | null>(null)
  const busy = useSignal(false)

  const assets = useComputed(() => query.data.value?.assets ?? [])
  const error = useComputed(() => localError.value ?? query.error.value?.message ?? null)

  const setAssets = useCallback((updater: (prev: Asset[]) => Asset[]) => {
    queryClient.setQueryData<{ assets: Asset[] }>(ASSETS_KEY, (prev) => ({
      assets: updater(prev?.assets ?? []),
    }))
  }, [])

  const refresh = useCallback(async () => {
    localError.value = null
    try {
      await queryClient.fetchQuery({
        queryKey: ASSETS_KEY,
        queryFn: () => listAssetsApi(),
      })
    } catch (err) {
      localError.value = (err as Error).message
    }
  }, [])

  const upload = useCallback(
    async (file: File) => {
      busy.value = true
      localError.value = null
      try {
        const size = await imageSize(file)
        const { asset } = await uploadAssetApi(file, {
          name: file.name,
          width: size.width,
          height: size.height,
        })
        setAssets((prev) => [asset, ...prev])
        return asset
      } catch (err) {
        localError.value = (err as Error).message
        return null
      } finally {
        busy.value = false
      }
    },
    [setAssets],
  )

  const remove = useCallback(
    async (id: number) => {
      busy.value = true
      localError.value = null
      try {
        await deleteAssetApi(id)
        setAssets((prev) => prev.filter((a) => a.id !== id))
      } catch (err) {
        localError.value = (err as Error).message
      } finally {
        busy.value = false
      }
    },
    [setAssets],
  )

  return { assets, setAssets, busy, error, refresh, upload, remove }
}
