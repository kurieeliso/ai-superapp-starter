import { useCallback, useEffect, useState } from 'react'
import { getBillingClient, type PlanId, type Subscription } from '@/lib/billing'

export function useBilling() {
  const client = getBillingClient()
  const [subscription, setSubscription] = useState<Subscription | null>(null)
  const [loading, setLoading] = useState(true)
  const [pending, setPending] = useState<PlanId | null>(null)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    setLoading(true)
    try {
      setSubscription(await client.getSubscription())
    } finally {
      setLoading(false)
    }
  }, [client])

  useEffect(() => {
    let active = true
    client.getSubscription().then((sub) => {
      if (active) {
        setSubscription(sub)
        setLoading(false)
      }
    })
    return () => {
      active = false
    }
  }, [client])

  const checkout = useCallback(
    async (planId: PlanId) => {
      setError(null)
      setPending(planId)
      try {
        await client.checkout(planId)
        await refresh()
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Checkout failed.')
      } finally {
        setPending(null)
      }
    },
    [client, refresh],
  )

  const manage = useCallback(async () => {
    setError(null)
    try {
      await client.manage()
      await refresh()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not open management.')
    }
  }, [client, refresh])

  return { subscription, loading, pending, error, checkout, manage }
}
