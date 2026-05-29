import { Check, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { PLANS, getPlan, isUsingRealBilling } from '@/lib/billing'
import { getPlatform } from '@/lib/platform'
import { useBilling } from '@/features/billing/useBilling'

export function BillingPage() {
  const { subscription, loading, pending, error, checkout, manage } =
    useBilling()

  const currentId = subscription?.planId ?? 'free'
  const current = getPlan(currentId)
  const isPaid = currentId !== 'free' && subscription?.status === 'active'

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="text-2xl font-semibold">Billing</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Manage your subscription. Payments run through{' '}
        {getPlatform() === 'ios' || getPlatform() === 'android'
          ? 'in-app purchases'
          : 'Stripe'}{' '}
        on this platform.
      </p>

      <div className="mt-6 flex items-center justify-between rounded-2xl border border-border bg-card p-5">
        <div>
          <p className="text-sm text-muted-foreground">Current plan</p>
          <p className="text-lg font-semibold">
            {loading ? '…' : current.name}
            {isPaid && subscription?.renewsAt && (
              <span className="ml-2 text-sm font-normal text-muted-foreground">
                renews {new Date(subscription.renewsAt).toLocaleDateString()}
              </span>
            )}
          </p>
        </div>
        {isPaid && (
          <Button variant="outline" size="sm" onClick={manage}>
            Manage
          </Button>
        )}
      </div>

      {error && (
        <p className="mt-4 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {error}
        </p>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {PLANS.map((plan) => {
          const isCurrent = plan.id === currentId
          const isPending = pending === plan.id
          return (
            <div
              key={plan.id}
              className={cn(
                'flex flex-col rounded-2xl border bg-card p-5',
                isCurrent ? 'border-primary' : 'border-border',
              )}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-medium">{plan.name}</h3>
                {isCurrent && (
                  <span className="rounded-full bg-primary/15 px-2 py-0.5 text-xs font-medium text-primary">
                    Current
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {plan.tagline}
              </p>
              <p className="mt-3">
                <span className="text-3xl font-semibold">${plan.price}</span>
                <span className="text-sm text-muted-foreground">/mo</span>
              </p>
              <ul className="mt-4 flex-1 space-y-2 text-sm">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                className="mt-5 w-full"
                variant={isCurrent ? 'secondary' : 'default'}
                disabled={isCurrent || isPending}
                onClick={() => checkout(plan.id)}
              >
                {isPending && <Loader2 className="size-4 animate-spin" />}
                {isCurrent
                  ? 'Current plan'
                  : plan.price === 0
                    ? 'Downgrade'
                    : 'Upgrade'}
              </Button>
            </div>
          )
        })}
      </div>

      {!isUsingRealBilling() && (
        <p className="mt-6 text-center text-xs text-muted-foreground">
          Demo mode — checkout updates your plan locally. Set
          VITE_BILLING_PROVIDER=stripe and VITE_BILLING_API for real payments.
        </p>
      )}
    </div>
  )
}
