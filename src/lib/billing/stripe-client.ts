import { getPlan } from './plans'
import type { BillingClient, PlanId, Subscription } from './types'

/**
 * Web/desktop billing via Stripe. Talks to your backend (e.g. Supabase Edge
 * Functions) which holds the secret key and creates Checkout/Portal sessions.
 *
 * Expected endpoints, both returning `{ "url": "https://..." }`:
 *   POST {base}/subscription            -> current subscription JSON
 *   POST {base}/checkout  { priceId }   -> Stripe Checkout session URL
 *   POST {base}/portal                  -> Stripe Billing Portal URL
 */
export class StripeBillingClient implements BillingClient {
  readonly id = 'stripe'
  private readonly base: string

  constructor(base: string) {
    this.base = base.replace(/\/$/, '')
  }

  private async post<T>(path: string, body?: unknown): Promise<T> {
    const res = await fetch(`${this.base}${path}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
      credentials: 'include',
    })
    if (!res.ok) throw new Error(`Billing request failed: ${res.status}`)
    return res.json() as Promise<T>
  }

  async getSubscription(): Promise<Subscription> {
    return this.post<Subscription>('/subscription')
  }

  async checkout(planId: PlanId): Promise<void> {
    const priceId = getPlan(planId).stripePriceId
    if (!priceId) throw new Error(`Plan ${planId} has no Stripe price configured`)
    const { url } = await this.post<{ url: string }>('/checkout', { priceId })
    window.location.href = url
  }

  async manage(): Promise<void> {
    const { url } = await this.post<{ url: string }>('/portal')
    window.location.href = url
  }
}
