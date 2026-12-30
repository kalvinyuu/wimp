import type { Context, Next } from "hono"
import { auth } from "../auth"

export type AuthUser = {
  id: string
  email: string
  name: string
  image?: string | null
}

export type AuthSession = {
  id: string
  userId: string
  expiresAt: Date
  token: string
}

export type AuthContextVars = {
  user: AuthUser
  session: AuthSession
}

export const requireAuth = async (
  c: Context<{ Variables: AuthContextVars }>,
  next: Next,
): Promise<Response | void> => {
  const session = await auth.api.getSession({ headers: c.req.raw.headers })
  if (!session) {
    return c.json({ error: "Unauthorized" }, 401)
  }
  c.set("user", session.user)
  c.set("session", session.session)
  return next()
}
