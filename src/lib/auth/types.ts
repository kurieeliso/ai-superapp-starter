export interface AuthUser {
  id: string
  email: string
  name?: string
}

export interface AuthSession {
  user: AuthUser
}

export interface AuthResult {
  session: AuthSession | null
  error: string | null
}

/**
 * Provider-agnostic auth interface. Implemented once per backend (mock,
 * Supabase, …) so screens and route guards never depend on the backend.
 */
export interface AuthClient {
  readonly id: string
  getSession(): Promise<AuthSession | null>
  signIn(email: string, password: string): Promise<AuthResult>
  signUp(email: string, password: string, name?: string): Promise<AuthResult>
  signOut(): Promise<void>
  /** Subscribe to session changes; returns an unsubscribe fn. */
  onChange(cb: (session: AuthSession | null) => void): () => void
}
