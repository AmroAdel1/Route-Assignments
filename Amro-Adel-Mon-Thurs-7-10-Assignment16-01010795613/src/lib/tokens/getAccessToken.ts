import { getToken } from "next-auth/jwt"
import { headers } from "next/headers"

export async function getAccessToken(): Promise<string | null> {
  const jwt = await getToken({
    req: { headers: await headers() }, // get headers
    secret: process.env.AUTH_SECRET, // to decrypt cookies
  })
  return jwt?.accessToken ?? null
}
