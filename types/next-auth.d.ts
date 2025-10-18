import NextAuth from "next-auth"
import { JWT } from "next-auth/jwt"

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      name?: string | null
      email?: string | null
      image?: string | null
      googleId?: string
    }
    accessToken?: string
  }

  interface User {
    id: string
    googleId?: string
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    userId?: string
    googleId?: string
    accessToken?: string
  }
}