import { lazy, Suspense } from "preact/compat"
import { useSignal, useSignalEffect } from "@preact/signals"
import Wimp from "./Wimp"
import { ErrorBoundary } from "./components/ErrorBoundary"

// Lazy so the image demo never downloads ffmpeg's JS. The wasm core is fetched
// only when a video page action needs it.
const VideoEditor = lazy(() =>
  import("./video/VideoEditor").then((m) => ({ default: m.VideoEditor })),
)

export function App() {
  const route = useSignal(location.hash)

  useSignalEffect(() => {
    const onHash = () => (route.value = location.hash)
    window.addEventListener("hashchange", onHash)
    return () => window.removeEventListener("hashchange", onHash)
  })

  if (route.value === "#video") {
    return (
      <ErrorBoundary>
        <Suspense fallback={null}>
          <VideoEditor />
        </Suspense>
      </ErrorBoundary>
    )
  }

  return (
    <div className="h-dvh w-screen overflow-hidden bg-[var(--wimp-bg)]">
      <ErrorBoundary>
        <Wimp modeSwitch />
      </ErrorBoundary>
    </div>
  )
}

export default App
