import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import type { AuthClient, AuthResult, AuthSession } from './types'

function toSession(
  user: { id: string; email?: string; user_metadata?: { name?: string } } | null,
): AuthSession | null {
  if (!user) return null
  return {
    user: {
      id: user.id,
      email: user.email ?? '',
      name: user.user_metadata?.name,
    },
  }
}

export class SupabaseAuthClient implements AuthClient {
  readonly id = 'supabase'
  private supabase: SupabaseClient

  constructor(url: string, anonKey: string) {
    this.supabase = createClient(url, anonKey)
  }

  async getSession(): Promise<AuthSession | null> {
    const { data } = await this.supabase.auth.getSession()
    return toSession(data.session?.user ?? null)
  }

  async signIn(email: string, password: string): Promise<AuthResult> {
    const { data, error } = await this.supabase.auth.signInWithPassword({
      email,
      password,
    })
    if (error) return { session: null, error: error.message }
    return { session: toSession(data.user), error: null }
  }

  async signUp(
    email: string,
    password: string,
    name?: string,
  ): Promise<AuthResult> {
    const { data, error } = await this.supabase.auth.signUp({
      email,
      password,
      options: { data: { name } },
    })
    if (error) return { session: null, error: error.message }
    return { session: toSession(data.user), error: null }
  }

  async signOut(): Promise<void> {
    await this.supabase.auth.signOut()
  }

  onChange(cb: (session: AuthSession | null) => void): () => void {
    const { data } = this.supabase.auth.onAuthStateChange((_event, session) => {
      cb(toSession(session?.user ?? null))
    })
    return () => data.subscription.unsubscribe()
  }
}
