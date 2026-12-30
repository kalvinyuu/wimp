import { useCallback } from "preact/hooks"
import { useSignal } from "@preact/signals"
import { authClient } from "./auth-client"

type Mode = "sign-in" | "sign-up"

interface AuthPageProps {
  onAuthenticated: () => void
}

export function AuthPage({ onAuthenticated }: AuthPageProps) {
  const mode = useSignal<Mode>("sign-in")
  const name = useSignal("")
  const email = useSignal("")
  const password = useSignal("")
  const error = useSignal<string | null>(null)
  const submitting = useSignal(false)

  const submit = useCallback(
    async (e: Event) => {
      e.preventDefault()
      error.value = null
      submitting.value = true
      try {
        const res =
          mode.value === "sign-up"
            ? await authClient.signUp.email({
                name: name.value,
                email: email.value,
                password: password.value,
              })
            : await authClient.signIn.email({ email: email.value, password: password.value })
        if (res.error) {
          error.value = res.error.message ?? "Something went wrong"
          return
        }
        onAuthenticated()
      } finally {
        submitting.value = false
      }
    },
    [mode, name, email, password, onAuthenticated],
  )

  const switchMode = useCallback(() => {
    mode.value = mode.value === "sign-in" ? "sign-up" : "sign-in"
    error.value = null
  }, [])

  return (
    <div className="page">
      <div className="card">
        <h1 className="brand">wimp</h1>
        <p className="tagline">Cloud workspace</p>

        <div className="tabs">
          <button
            className={mode.value === "sign-in" ? "tab active" : "tab"}
            onClick={switchMode}
            type="button"
          >
            Sign in
          </button>
          <button
            className={mode.value === "sign-up" ? "tab active" : "tab"}
            onClick={switchMode}
            type="button"
          >
            Sign up
          </button>
        </div>

        <form onSubmit={submit}>
          {mode.value === "sign-up" && (
            <label>
              Name
              <input
                value={name.value}
                onInput={(e) => (name.value = (e.target as HTMLInputElement).value)}
                placeholder="Ada Lovelace"
                autoComplete="name"
              />
            </label>
          )}
          <label>
            Email
            <input
              type="email"
              value={email.value}
              onInput={(e) => (email.value = (e.target as HTMLInputElement).value)}
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password.value}
              onInput={(e) => (password.value = (e.target as HTMLInputElement).value)}
              placeholder="••••••••"
              autoComplete={mode.value === "sign-up" ? "new-password" : "current-password"}
              minLength={8}
              required
            />
          </label>
          {error.value && <p className="error">{error.value}</p>}
          <button className="primary" type="submit" disabled={submitting.value}>
            {submitting.value
              ? "Please wait…"
              : mode.value === "sign-up"
                ? "Create account"
                : "Sign in"}
          </button>
        </form>

        <div className="divider">
          <span>or</span>
        </div>

        <div className="social">
          <button type="button" onClick={() => authClient.signIn.social({ provider: "google" })}>
            Continue with Google
          </button>
          <button type="button" onClick={() => authClient.signIn.social({ provider: "github" })}>
            Continue with GitHub
          </button>
        </div>
      </div>
    </div>
  )
}
