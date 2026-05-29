import type { Plan, PlanId } from './types'

export const PLANS: Plan[] = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    tagline: 'Kick the tires.',
    features: ['100 messages / month', 'Mock AI provider', 'Community support'],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 19,
    tagline: 'For solo builders shipping fast.',
    features: [
      'Unlimited messages',
      'Bring your own AI provider',
      'Email support',
      'Web, mobile & desktop',
    ],
    stripePriceId: 'price_replace_me_pro',
    iapProductId: 'app.aisuperapp.pro.monthly',
  },
  {
    id: 'team',
    name: 'Team',
    price: 49,
    tagline: 'For teams that need more.',
    features: [
      'Everything in Pro',
      'Up to 10 seats',
      'Priority support',
      'Usage analytics',
    ],
    stripePriceId: 'price_replace_me_team',
    iapProductId: 'app.aisuperapp.team.monthly',
  },
]

export const getPlan = (id: PlanId) =>
  PLANS.find((p) => p.id === id) ?? PLANS[0]
