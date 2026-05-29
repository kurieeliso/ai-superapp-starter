import { useState, type FormEvent } from 'react'
import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

const KEY = 'ai-starter.waitlist'

/**
 * Email capture for validating demand. In demo mode it stores locally so the
 * UI works out of the box. For a real launch, set VITE_WAITLIST_ENDPOINT to a
 * form backend (Formspree, ConvertKit, a Supabase function, …) — the POST
 * sends `{ email }`.
 */
export function WaitlistForm() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!email.trim()) return
    setBusy(true)
    setError(null)

    const endpoint = import.meta.env.VITE_WAITLIST_ENDPOINT
    try {
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ email }),
        })
        if (!res.ok) throw new Error('Request failed')
      } else {
        const list = JSON.parse(localStorage.getItem(KEY) || '[]') as string[]
        localStorage.setItem(KEY, JSON.stringify([...list, email]))
      }
      setDone(true)
    } catch {
      setError('Something went wrong. Try again.')
    } finally {
      setBusy(false)
    }
  }

  if (done) {
    return (
      <div className="flex items-center justify-center gap-2 rounded-xl border border-primary/40 bg-primary/10 px-4 py-3 text-sm">
        <Check className="size-4 text-primary" />
        You're on the list — we'll email you at launch.
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-2 sm:flex-row">
      <Input
        type="email"
        required
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="sm:flex-1"
      />
      <Button type="submit" disabled={busy}>
        {busy ? 'Joining…' : 'Get early access'}
      </Button>
      {error && (
        <p className="text-sm text-destructive sm:hidden">{error}</p>
      )}
    </form>
  )
}
