import { Component } from "preact"
import type { ComponentChildren } from "preact"

interface Props {
  children: ComponentChildren
}

interface State {
  hasError: boolean
  error: Error | null
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  public componentDidCatch(error: Error) {
    console.error("Uncaught error:", error)
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--wimp-bg)] p-8 text-center text-[var(--wimp-text)]">
          <div className="w-full max-w-md rounded-[12px] border border-[var(--wimp-border)] bg-[var(--wimp-surface)] p-8">
            <h1 className="mb-3 text-lg font-semibold text-[var(--wimp-text)]">
              Editor hit a problem
            </h1>
            <p className="mb-5 text-sm text-[var(--wimp-text-2)]">
              This can happen with very large images or complex filters.
            </p>
            <div className="mb-5 max-h-32 overflow-auto rounded-[8px] border border-[var(--wimp-border)] bg-[var(--wimp-bg)] p-3 text-left">
              <code className="font-mono text-xs text-[var(--wimp-danger)]">
                {this.state.error?.message}
              </code>
            </div>
            <button
              onClick={() => window.location.reload()}
              className="btn-premium btn-premium-primary w-full"
            >
              Restart editor
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
