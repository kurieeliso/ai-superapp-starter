import { isMobile } from '@/lib/platform'
import { IapBillingClient } from './iap-client'
import { MockBillingClient } from './mock-client'
import { StripeBillingClient } from './stripe-client'
import type { BillingClient } from './types'

export type {
  BillingClient,
  Plan,
  PlanId,
  Subscription,
  SubscriptionStatus,
} from './types'
export { PLANS, getPlan } from './plans'

let client: BillingClient | null = null

/**
 * Returns the active billing client:
 * - mobile (iOS/Android) → IAP (store rules require it)
 * - web/desktop with VITE_BILLING_PROVIDER=stripe + VITE_BILLING_API → Stripe
 * - otherwise → localStorage mock so the UI works with zero config
 */
export function getBillingClient(): BillingClient {
  if (client) return client

  if (isMobile()) {
    client = new IapBillingClient()
    return client
  }

  const provider = import.meta.env.VITE_BILLING_PROVIDER
  const api = import.meta.env.VITE_BILLING_API
  client =
    provider === 'stripe' && api
      ? new StripeBillingClient(api)
      : new MockBillingClient()
  return client
}

export const isUsingRealBilling = () =>
  isMobile() ||
  (import.meta.env.VITE_BILLING_PROVIDER === 'stripe' &&
    Boolean(import.meta.env.VITE_BILLING_API))
