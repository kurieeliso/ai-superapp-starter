import type { BillingClient, PlanId, Subscription } from './types'

const KEY = 'ai-starter.mock-billing'
const DAY = 24 * 60 * 60 * 1000

function load(): Subscription {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw) as Subscription
  } catch {
    // ignore
  }
  return { planId: 'free', status: 'active' }
}

/**
 * localStorage-backed billing so the starter's billing UI works with no
 * Stripe account. "Checkout" just flips the local plan. Swap for Stripe via
 * VITE_BILLING_PROVIDER=stripe.
 */
export class MockBillingClient implements BillingClient {
  readonly id = 'mock'

  async getSubscription(): Promise<Subscription> {
    return load()
  }

  async checkout(planId: PlanId): Promise<void> {
    const sub: Subscription =
      planId === 'free'
        ? { planId, status: 'active' }
        : { planId, status: 'active', renewsAt: Date.now() + 30 * DAY }
    localStorage.setItem(KEY, JSON.stringify(sub))
  }

  async manage(): Promise<void> {
    // In demo mode "manage" downgrades back to free.
    localStorage.setItem(
      KEY,
      JSON.stringify({ planId: 'free', status: 'active' } satisfies Subscription),
    )
  }
}
