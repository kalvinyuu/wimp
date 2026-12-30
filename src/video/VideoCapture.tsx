import { useRef } from "preact/hooks"
import { useSignal, useSignalEffect } from "@preact/signals"
import type { FunctionComponent } from "preact"

interface VideoCaptureProps {
  onCapture: (file: File) => void
  onClose: () => void
}

const isMobileDevice = (): boolean =>
  typeof window !== "undefined" && (window.matchMedia?.("(pointer: coarse)").matches ?? false)

function stopTracks(stream: MediaStream | null): void {
  stream?.getTracks().forEach((track) => track.stop())
}

function cameraMessage(error: unknown): string {
  const name = (error as { name?: string })?.name
  if (name === "NotAllowedError") return "Camera/microphone permission was denied."
  if (name === "NotFoundError") return "No camera was found. Choose a video instead."
  if (name === "NotReadableError") return "The camera is in use by another app."
  if (!window.isSecureContext) return "Recording needs HTTPS (or localhost)."
  return (error as Error)?.message || "Could not start the camera."
}

function bestMime(): string {
  const candidates = ["video/mp4", "video/webm;codecs=vp9", "video/webm"]
  return candidates.find((type) => MediaRecorder.isTypeSupported(type)) ?? ""
}

/**
 * Record a clip from the phone/desktop camera. Mobile uses the browser's native
 * video camera (capture="environment"); desktop records the webcam with audio.
 * The result is handed to the video editor as a normal File, so the rest of the
 * pipeline (ffmpeg, captions, cuts) is identical to an imported clip.
 */
export const VideoCapture: FunctionComponent<VideoCaptureProps> = ({ onCapture, onClose }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const recorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])
  const timerRef = useRef<number | null>(null)
  const error = useSignal("")
  const ready = useSignal(false)
  const recording = useSignal(false)
  const seconds = useSignal(0)
  const mobile = isMobileDevice()

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current)
      timerRef.current = null
    }
  }

  const cleanup = () => {
    clearTimer()
    if (recorderRef.current?.state === "recording") recorderRef.current.stop()
    recorderRef.current = null
    stopTracks(streamRef.current)
    streamRef.current = null
    ready.value = false
    recording.value = false
    seconds.value = 0
  }

  useSignalEffect(() => {
    if (mobile) return
    let cancelled = false
    error.value = ""
    ready.value = false

    const media = navigator.mediaDevices
    if (!media?.getUserMedia) {
      error.value = "This browser has no camera API. Choose a video instead."
      return
    }

    media
      .getUserMedia({ video: { facingMode: "environment" }, audio: true })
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
      cleanup()
    }
  })

  const start = () => {
    const stream = streamRef.current
    if (!stream || recording.value) return
    const mime = bestMime()
    const recorder = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined)
    chunksRef.current = []
    recorder.ondataavailable = (event) => {
      if (event.data.size) chunksRef.current.push(event.data)
    }
    recorder.onstop = () => {
      clearTimer()
      const type = recorder.mimeType || "video/webm"
      const blob = new Blob(chunksRef.current, { type })
      const extension = type.includes("mp4") ? "mp4" : "webm"
      if (blob.size) {
        onCapture(new File([blob], `recording-${Date.now()}.${extension}`, { type }))
        onClose()
      } else {
        error.value = "Nothing was recorded. Try again."
      }
      cleanup()
    }
    recorderRef.current = recorder
    recorder.start()
    recording.value = true
    seconds.value = 0
    timerRef.current = window.setInterval(() => (seconds.value += 1), 1000)
  }

  const stop = () => recorderRef.current?.stop()

  const picked = (file: File | undefined | null) => {
    if (!file) return
    onCapture(file)
    onClose()
  }

  const clock = (total: number) => {
    const m = Math.floor(total / 60)
    const s = total % 60
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Record a video"
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-[12px] border border-[var(--wimp-border)] bg-[var(--wimp-surface)]">
        <div className="flex items-center justify-between border-b border-[var(--wimp-border)] px-5 py-3">
          <div>
            <h2 className="text-sm font-semibold text-[var(--wimp-text)]">Record video</h2>
            <p className="text-[11px] text-[var(--wimp-text-2)]">
              {mobile ? "Opens your phone's video camera" : "Webcam + microphone"}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              cleanup()
              onClose()
            }}
            className="btn-premium btn-premium-secondary"
            aria-label="Close video recorder"
          >
            Close
          </button>
        </div>

        <div className="space-y-4 p-5">
          {mobile ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="btn-premium btn-premium-primary cursor-pointer px-4 py-8 text-center text-sm">
                Record with camera
                <input
                  type="file"
                  accept="video/*"
                  capture="environment"
                  className="sr-only"
                  onChange={(e) => picked(e.currentTarget.files?.[0])}
                />
              </label>
              <label className="btn-premium btn-premium-secondary cursor-pointer px-4 py-8 text-center text-sm">
                Choose a video
                <input
                  type="file"
                  accept="video/*"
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
                {recording.value && (
                  <span className="absolute left-3 top-3 rounded-full bg-[rgba(219,122,103,0.2)] px-2 py-1 font-mono text-[11px] font-medium text-[var(--wimp-danger)]">
                    ● {clock(seconds.value)}
                  </span>
                )}
              </div>
              {error.value && <p className="text-xs text-[var(--wimp-danger)]">{error.value}</p>}
              <div className="flex flex-wrap items-center gap-3">
                {!recording.value ? (
                  <button
                    type="button"
                    onClick={start}
                    disabled={!ready.value}
                    className="btn-premium btn-premium-primary disabled:opacity-40"
                  >
                    Start recording
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={stop}
                    className="btn-premium btn-premium-destructive"
                  >
                    Stop &amp; use
                  </button>
                )}
                <label className="btn-premium btn-premium-secondary cursor-pointer">
                  Choose a video
                  <input
                    type="file"
                    accept="video/*"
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
