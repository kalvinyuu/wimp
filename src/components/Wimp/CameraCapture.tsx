import { useRef } from "preact/hooks"
import { useSignal, useSignalEffect } from "@preact/signals"
import type { FunctionComponent } from "preact"

interface CameraCaptureProps {
  onCapture: (file: File) => void
  onClose: () => void
}

function stopTracks(stream: MediaStream | null): void {
  stream?.getTracks().forEach((track) => track.stop())
}

function isMobileDevice(): boolean {
  if (typeof window === "undefined") return false
  return window.matchMedia?.("(pointer: coarse)").matches ?? false
}

function cameraMessage(error: unknown): string {
  const name = (error as { name?: string })?.name
  if (name === "NotAllowedError") return "Camera permission was denied. Choose a photo instead."
  if (name === "NotFoundError") return "No camera was found. Choose a photo instead."
  if (name === "NotReadableError")
    return "The camera is in use by another app. Choose a photo instead."
  if (!window.isSecureContext)
    return "The camera needs HTTPS (or localhost). Choose a photo instead."
  return (error as Error)?.message || "Could not start the camera. Choose a photo instead."
}

/**
 * Camera capture for wimp. On a phone the browser's native camera is used
 * (`capture="environment"`); on desktop a live webcam preview is captured to a
 * PNG. Both paths return a File to the editor, which never talks to storage
 * itself — the host decides where the photo is saved.
 */
export const CameraCapture: FunctionComponent<CameraCaptureProps> = ({ onCapture, onClose }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const error = useSignal("")
  const ready = useSignal(false)
  const busy = useSignal(false)
  const mobile = isMobileDevice()

  useSignalEffect(() => {
    if (mobile) return
    let cancelled = false
    error.value = ""
    ready.value = false

    const media = navigator.mediaDevices
    if (!media?.getUserMedia) {
      error.value = "This browser has no camera API. Choose a photo instead."
      return
    }

    media
      .getUserMedia({ video: { facingMode: "environment" }, audio: false })
      .then((stream) => {
        if (cancelled) {
          stopTracks(stream)
          return
        }
        streamRef.current = stream
        if (videoRef.current) {
          videoRef.current.srcObject = stream
          void videoRef.current.play().catch(() => {})
        }
        ready.value = true
      })
      .catch((e) => {
        error.value = cameraMessage(e)
      })

    return () => {
      cancelled = true
      stopTracks(streamRef.current)
      streamRef.current = null
      ready.value = false
    }
  })

  const picked = (file: File | undefined | null) => {
    if (!file) return
    onCapture(file)
    onClose()
  }

  const takePhoto = async () => {
    const video = videoRef.current
    if (!video || !video.videoWidth || !video.videoHeight || busy.value) return
    busy.value = true
    error.value = ""
    try {
      const canvas = document.createElement("canvas")
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      canvas.getContext("2d")?.drawImage(video, 0, 0)
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"))
      if (!blob) throw new Error("Could not capture that frame")
      onCapture(new File([blob], `camera-${Date.now()}.png`, { type: "image/png" }))
      stopTracks(streamRef.current)
      streamRef.current = null
      onClose()
    } catch (e) {
      error.value = (e as Error).message
    } finally {
      busy.value = false
    }
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Take a photo"
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-[12px] border border-[var(--wimp-border)] bg-[var(--wimp-surface)]">
        <div className="flex items-center justify-between border-b border-[var(--wimp-border)] px-5 py-3">
          <div>
            <h2 className="text-sm font-semibold text-[var(--wimp-text)]">Take a photo</h2>
            <p className="text-[11px] text-[var(--wimp-text-2)]">
              {mobile ? "Opens your phone's camera" : "Use the webcam, or choose a file"}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              stopTracks(streamRef.current)
              streamRef.current = null
              onClose()
            }}
            className="btn-premium btn-premium-secondary"
            aria-label="Close camera"
          >
            Close
          </button>
        </div>

        <div className="space-y-4 p-5">
          {mobile ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="btn-premium btn-premium-primary cursor-pointer px-4 py-6 text-center">
                Take photo
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  className="sr-only"
                  onChange={(e) => picked(e.currentTarget.files?.[0])}
                />
              </label>
              <label className="btn-premium btn-premium-secondary cursor-pointer px-4 py-6 text-center">
                Choose a photo
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => picked(e.currentTarget.files?.[0])}
                />
              </label>
            </div>
          ) : (
            <>
              <div className="relative overflow-hidden rounded-xl border border-[var(--wimp-border)] bg-black">
                <video
                  ref={videoRef}
                  autoplay
                  muted
                  playsInline
                  className="aspect-video w-full object-contain"
                />
                {!ready.value && !error.value && (
                  <span className="absolute inset-0 flex items-center justify-center text-xs text-[var(--wimp-text-2)]">
                    Starting camera…
                  </span>
                )}
              </div>
              {error.value && <p className="text-xs text-[var(--wimp-danger)]">{error.value}</p>}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={takePhoto}
                  disabled={!ready.value || busy.value}
                  className="btn-premium btn-premium-primary px-6 disabled:opacity-40"
                >
                  {busy.value ? "Capturing…" : "Take photo"}
                </button>
                <label className="btn-premium btn-premium-secondary cursor-pointer px-4">
                  Choose a photo
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(e) => picked(e.currentTarget.files?.[0])}
                  />
                </label>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
