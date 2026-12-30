import { createAuthClient } from "better-auth/client"

export const authClient = createAuthClient()

export type AuthSession = Awaited<ReturnType<typeof authClient.getSession>>["data"]
