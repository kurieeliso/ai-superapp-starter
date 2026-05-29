import { createContext } from 'react'
import type { AuthSession } from './types'

export interface AuthContextValue {
  session: AuthSession | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<string | null>
  signUp: (
    email: string,
    password: string,
    name?: string,
  ) => Promise<string | null>
  signOut: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)
