import type { AuthClient, AuthResult, AuthSession } from './types'

const KEY = 'ai-starter.mock-auth'

function uid() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36)
}

function load(): AuthSession | null {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as AuthSession) : null
  } catch {
    return null
  }
}

/**
 * localStorage-backed auth so the starter runs with zero config. Accepts any
 * email/password. Swap for Supabase by setting VITE_SUPABASE_URL/ANON_KEY.
 */
export class MockAuthClient implements AuthClient {
  readonly id = 'mock'
  private listeners = new Set<(s: AuthSession | null) => void>()

  private emit(session: AuthSession | null) {
    if (session) localStorage.setItem(KEY, JSON.stringify(session))
    else localStorage.removeItem(KEY)
    this.listeners.forEach((cb) => cb(session))
  }

  async getSession(): Promise<AuthSession | null> {
    return load()
  }

  async signIn(email: string, password: string): Promise<AuthResult> {
    if (!email || !password) {
      return { session: null, error: 'Email and password are required.' }
    }
    const session: AuthSession = {
      user: { id: uid(), email, name: email.split('@')[0] },
    }
    this.emit(session)
    return { session, error: null }
  }

  async signUp(
    email: string,
    password: string,
    name?: string,
  ): Promise<AuthResult> {
    if (!email || !password) {
      return { session: null, error: 'Email and password are required.' }
    }
    const session: AuthSession = {
      user: { id: uid(), email, name: name || email.split('@')[0] },
    }
    this.emit(session)
    return { session, error: null }
  }

  async signOut(): Promise<void> {
    this.emit(null)
  }

  onChange(cb: (session: AuthSession | null) => void): () => void {
    this.listeners.add(cb)
    return () => this.listeners.delete(cb)
  }
}
