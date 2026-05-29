import { getPlan } from './plans'
import type { BillingClient, PlanId, Subscription } from './types'

/**
 * Mobile billing stub. App Store / Play Store rules require digital
 * subscriptions to use native in-app purchases — you cannot use Stripe here.
 *
 * Recommended: wire this to RevenueCat (`@revenuecat/purchases-capacitor`),
 * which wraps StoreKit and Google Play Billing behind one API and handles
 * receipt validation. The product IDs live on each plan as `iapProductId`.
 *
 * The methods below throw with guidance so the path is obvious during port.
 */
export class IapBillingClient implements BillingClient {
  readonly id = 'iap'

  async getSubscription(): Promise<Subscription> {
    // TODO: read entitlements, e.g. Purchases.getCustomerInfo()
    return { planId: 'free', status: 'active' }
  }

  async checkout(planId: PlanId): Promise<void> {
    const productId = getPlan(planId).iapProductId
    // TODO: Purchases.purchaseStoreProduct(...) with `productId`
    throw new Error(
      `IAP not wired yet. Purchase product "${productId}" via RevenueCat / native StoreKit. See src/lib/billing/iap-client.ts`,
    )
  }

  async manage(): Promise<void> {
    // TODO: open native subscription management (App Store / Play settings deep link)
    throw new Error(
      'IAP not wired yet. Deep-link to the platform subscription settings here.',
    )
  }
}
