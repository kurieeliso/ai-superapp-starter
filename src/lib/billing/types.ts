export type PlanId = 'free' | 'pro' | 'team'

export interface Plan {
  id: PlanId
  name: string
  /** Price in USD per month. 0 = free. */
  price: number
  tagline: string
  features: string[]
  /** Maps to a Stripe Price ID in your dashboard (web/desktop checkout). */
  stripePriceId?: string
  /** Maps to a product ID in App Store / Play Console (mobile IAP). */
  iapProductId?: string
}

export type SubscriptionStatus = 'active' | 'canceled' | 'none'

export interface Subscription {
  planId: PlanId
  status: SubscriptionStatus
  /** Unix ms when the current period ends, if known. */
  renewsAt?: number
}

export interface BillingClient {
  readonly id: string
  getSubscription(): Promise<Subscription>
  /** Start a purchase/checkout for a plan. May redirect (web) or open a native sheet (mobile). */
  checkout(planId: PlanId): Promise<void>
  /** Open the management surface (Stripe portal on web, store subscriptions on mobile). */
  manage(): Promise<void>
}
