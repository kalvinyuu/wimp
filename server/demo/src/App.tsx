import { useSignal, useSignalEffect } from "@preact/signals"
import { authClient, type AuthSession } from "./auth-client"
import { AuthPage } from "./AuthPage"
import { Studio } from "./cloud/Studio"

export function App() {
  const session = useSignal<AuthSession>(null)
  const loading = useSignal(true)

  useSignalEffect(() => {
    authClient.getSession().then((res) => {
      session.value = res.data
      loading.value = false
    })
  })

  if (loading.value) {
    return (
      <div className="page">
        <p className="muted">Loading…</p>
      </div>
    )
  }

  if (!session.value) {
    return (
      <AuthPage
        onAuthenticated={async () => {
          const res = await authClient.getSession()
          session.value = res.data
        }}
      />
    )
  }

  return (
    <Studio
      user={{ name: session.value.user.name, email: session.value.user.email }}
      onSignOut={async () => {
        await authClient.signOut()
        session.value = null
      }}
    />
  )
}
