import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Smartphone,
  Monitor,
  Globe,
  Sparkles,
  Zap,
  ShieldCheck,
  Code2,
  Boxes,
  Check,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { WaitlistForm } from '@/features/waitlist/WaitlistForm'

const LIST_PRICE = 149
const LAUNCH_PRICE = 79
const PREORDER_URL = import.meta.env.VITE_PREORDER_URL as string | undefined

const PLATFORMS = [
  { icon: Globe, label: 'Web', desc: 'Vite + React, deploy anywhere.' },
  { icon: Smartphone, label: 'Mobile', desc: 'iOS & Android via Capacitor.' },
  { icon: Monitor, label: 'Desktop', desc: 'Windows, macOS, Linux via Electron.' },
]

const FEATURES = [
  {
    icon: Sparkles,
    title: 'Streaming AI chat',
    desc: 'Token-by-token streaming UI with a provider-agnostic backend — swap in any model.',
  },
  {
    icon: ShieldCheck,
    title: 'Auth & route guards',
    desc: 'Supabase auth with protected routes. A mock fallback runs with zero config.',
  },
  {
    icon: Zap,
    title: 'Billing, done right',
    desc: 'Stripe for web/desktop and in-app purchases for mobile — the part everyone skips.',
  },
  {
    icon: Boxes,
    title: 'One codebase, 3 targets',
    desc: 'Electron + Capacitor wrappers and build scripts. Ship everywhere from one repo.',
  },
  {
    icon: Code2,
    title: 'TypeScript, end to end',
    desc: 'Strict types, clean architecture, Tailwind + shadcn-style UI you can actually read.',
  },
  {
    icon: Check,
    title: 'Runs out of the box',
    desc: 'npm install, npm run dev — everything works with no API keys, then drop in real backends.',
  },
]

const STACK = ['React 19', 'Vite', 'TypeScript', 'Tailwind v4', 'Supabase', 'Capacitor', 'Electron', 'Stripe']

const FAQ = [
  {
    q: 'What exactly do I get?',
    a: 'The full source: streaming AI chat, auth, billing, and the web/mobile/desktop build setup — plus docs on shipping to each platform.',
  },
  {
    q: 'Do I need API keys to try it?',
    a: 'No. Every layer (AI, auth, billing) ships with a mock that runs offline, so you can explore immediately and wire real backends later.',
  },
  {
    q: 'Can I really ship to the App Store and desktop?',
    a: 'Yes. Capacitor wraps the web app for iOS/Android and Electron for desktop. Mobile billing uses in-app purchases automatically, per store rules.',
  },
  {
    q: 'What license?',
    a: 'One-time purchase, use it in unlimited personal and commercial projects. Lifetime updates.',
  },
]

export function LandingPage() {
  // HashRouter owns the URL hash, so in-page anchors use programmatic scroll.
  const scrollToPricing = () =>
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div className="min-h-svh">
      <header className="sticky top-0 z-10 border-b border-border/60 bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Sparkles className="size-5" />
            </div>
            <span className="font-semibold">AI Superapp Starter</span>
          </div>
          <nav className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm">
              <Link to="/signup">Live demo</Link>
            </Button>
            <Button size="sm" onClick={scrollToPricing}>
              Get it
            </Button>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6">
        {/* Hero */}
        <section className="py-20 text-center">
          <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            One codebase · web · mobile · desktop
          </div>
          <h1 className="mx-auto max-w-3xl text-balance text-5xl font-semibold tracking-tight">
            Ship your AI app everywhere, from one React codebase.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-balance text-lg text-muted-foreground">
            A production starter with streaming AI chat, auth, and billing —
            packaged for web, iOS, Android, and desktop. Stop rebuilding the
            same boilerplate three times.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="lg" onClick={scrollToPricing}>
              Get early access
              <ArrowRight className="size-4" />
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/signup">Try the live demo</Link>
            </Button>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Launch price{' '}
            <span className="font-semibold text-foreground">${LAUNCH_PRICE}</span>{' '}
            <span className="line-through">${LIST_PRICE}</span> · one-time ·
            lifetime updates
          </p>
        </section>

        {/* Platforms */}
        <section className="grid gap-4 sm:grid-cols-3">
          {PLATFORMS.map((p) => (
            <div
              key={p.label}
              className="rounded-2xl border border-border bg-card p-5"
            >
              <p.icon className="size-6 text-primary" />
              <h3 className="mt-3 font-medium">{p.label}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
            </div>
          ))}
        </section>

        {/* Features */}
        <section className="py-20">
          <h2 className="text-center text-3xl font-semibold tracking-tight">
            Everything wired, nothing to glue
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-balance text-center text-muted-foreground">
            The parts that take weeks — auth across platforms, streaming, mobile
            payments — already work.
          </p>
          <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.title}>
                <f.icon className="size-6 text-primary" />
                <h3 className="mt-3 font-medium">{f.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Stack */}
        <section className="flex flex-wrap items-center justify-center gap-2 pb-20">
          {STACK.map((s) => (
            <span
              key={s}
              className="rounded-full border border-border bg-card px-3 py-1 text-sm text-muted-foreground"
            >
              {s}
            </span>
          ))}
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-16">
          <div className="mx-auto max-w-lg rounded-3xl border border-primary/40 bg-card p-8 text-center">
            <p className="text-sm font-medium text-primary">Launch offer</p>
            <div className="mt-2 flex items-end justify-center gap-2">
              <span className="text-5xl font-semibold">${LAUNCH_PRICE}</span>
              <span className="mb-1 text-lg text-muted-foreground line-through">
                ${LIST_PRICE}
              </span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              One-time payment · unlimited projects · lifetime updates
            </p>

            <ul className="mt-6 space-y-2 text-left text-sm">
              {[
                'Full TypeScript source',
                'Web + iOS + Android + desktop',
                'AI chat, auth, and billing wired in',
                'Per-platform build & deploy docs',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8">
              {PREORDER_URL ? (
                <Button asChild size="lg" className="w-full">
                  <a href={PREORDER_URL} target="_blank" rel="noreferrer">
                    Pre-order now — ${LAUNCH_PRICE}
                  </a>
                </Button>
              ) : (
                <>
                  <p className="mb-3 text-sm text-muted-foreground">
                    Launching soon. Join the list for early access and the
                    launch discount.
                  </p>
                  <WaitlistForm />
                </>
              )}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-2xl py-16">
          <h2 className="text-center text-3xl font-semibold tracking-tight">
            Questions
          </h2>
          <div className="mt-8 divide-y divide-border">
            {FAQ.map((item) => (
              <div key={item.q} className="py-5">
                <h3 className="font-medium">{item.q}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.a}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        AI Superapp Starter · web · mobile · desktop
      </footer>
    </div>
  )
}
