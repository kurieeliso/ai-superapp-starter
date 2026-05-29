import { MockAuthClient } from './mock-client'
import { SupabaseAuthClient } from './supabase-client'
import type { AuthClient } from './types'

let client: AuthClient | null = null

/**
 * Returns the active auth client. Uses Supabase when VITE_SUPABASE_URL and
 * VITE_SUPABASE_ANON_KEY are set; otherwise falls back to a localStorage mock
 * so the starter runs with zero config.
 */
export function getAuthClient(): AuthClient {
  if (client) return client

  const url = import.meta.env.VITE_SUPABASE_URL
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

  client =
    url && anonKey ? new SupabaseAuthClient(url, anonKey) : new MockAuthClient()
  return client
}

export const isUsingRealAuth = () =>
  Boolean(
    import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY,
  )
