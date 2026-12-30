import { Hono } from "hono"
import { requireAuth, type AuthContextVars } from "../middleware/require-auth"

export const meRoute = new Hono<{ Variables: AuthContextVars }>().get("/me", requireAuth, (c) => {
  const user = c.get("user")
  const session = c.get("session")
  return c.json({
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      image: user.image ?? null,
    },
    session: {
      id: session.id,
      expiresAt: session.expiresAt,
    },
  })
})
