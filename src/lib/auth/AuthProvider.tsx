import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { getAuthClient } from './client'
import { AuthContext } from './context'
import type { AuthSession } from './types'

export function AuthProvider({ children }: { children: ReactNode }) {
  const client = getAuthClient()
  const [session, setSession] = useState<AuthSession | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    client.getSession().then((s) => {
      if (active) {
        setSession(s)
        setLoading(false)
      }
    })
    const unsub = client.onChange((s) => setSession(s))
    return () => {
      active = false
      unsub()
    }
  }, [client])

  const signIn = useCallback(
    async (email: string, password: string) => {
      const { session, error } = await client.signIn(email, password)
      if (session) setSession(session)
      return error
    },
    [client],
  )

  const signUp = useCallback(
    async (email: string, password: string, name?: string) => {
      const { session, error } = await client.signUp(email, password, name)
      if (session) setSession(session)
      return error
    },
    [client],
  )

  const signOut = useCallback(async () => {
    await client.signOut()
    setSession(null)
  }, [client])

  const value = useMemo(
    () => ({ session, loading, signIn, signUp, signOut }),
    [session, loading, signIn, signUp, signOut],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
