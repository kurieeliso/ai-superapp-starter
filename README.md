# AI Superapp Starter

A cross-platform AI app starter: one React codebase → web, mobile (Capacitor), and desktop (Electron). Ships with a streaming AI chat, ready to wire to any backend.

> Status: iteration 4 — one React codebase shipping to **web, mobile (Capacitor), and desktop (Electron)**, with streaming AI chat, auth, and billing.

## Stack

- React 19 + Vite 8 + TypeScript
- React Router for routing and protected routes
- Tailwind CSS v4 + shadcn/ui-style components
- Provider-agnostic AI layer (mock + HTTP/SSE adapters)
- Provider-agnostic auth (Supabase + localStorage mock fallback)
- Provider-agnostic billing (Stripe for web/desktop, IAP stub for mobile, mock fallback)

## Quick start

```bash
npm install
npm run dev
```

The app runs out of the box with **zero config**: a mock AI provider simulates token streaming and a localStorage mock handles auth (any email/password works). No API keys needed to explore.

## Auth (Supabase)

The app talks to an `AuthClient` interface ([src/lib/auth/types.ts](src/lib/auth/types.ts)), so screens and route guards never depend on the backend.

- **Demo mode (default):** no env vars → localStorage mock, any credentials work.
- **Real auth:** set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env` → Supabase is used automatically.

Routes: `/` (landing), `/login`, `/signup` are public; everything under `/app` is wrapped in `RequireAuth` and redirects to `/login` when signed out.

## Billing (Stripe + IAP)

The app talks to a `BillingClient` interface ([src/lib/billing/types.ts](src/lib/billing/types.ts)). The active client is chosen by platform and env:

- **Mobile (iOS/Android):** in-app purchases — required by App Store / Play rules. Wire [iap-client.ts](src/lib/billing/iap-client.ts) to RevenueCat or native StoreKit (product IDs live on each plan).
- **Web/desktop with Stripe:** set `VITE_BILLING_PROVIDER=stripe` and `VITE_BILLING_API` (a backend that holds your secret key and creates Checkout/Portal sessions).
- **Demo mode (default):** localStorage mock — "checkout" flips the plan locally so the UI is fully clickable with no Stripe account.

Plans and prices live in [src/lib/billing/plans.ts](src/lib/billing/plans.ts).

## Wiring a real AI backend

The chat UI talks to an `AIProvider` interface ([src/lib/ai/types.ts](src/lib/ai/types.ts)), so the UI never changes when you swap backends.

1. Stand up a streaming endpoint (recommended: a Supabase Edge Function that proxies Anthropic/OpenAI so your API key stays server-side). It should stream SSE lines of `data: {"delta":"..."}` ending with `data: [DONE]`.
2. Copy `.env.example` to `.env` and set:
   ```
   VITE_AI_PROVIDER=http
   VITE_AI_ENDPOINT=https://<project>.functions.supabase.co/chat
   ```

To add a different transport, implement `AIProvider` and register it in [src/lib/ai/index.ts](src/lib/ai/index.ts).

## Project layout

```
src/
  app/             authenticated app shell (sidebar layout)
  pages/           landing, login, signup, billing, settings
  components/ui/   shadcn-style primitives (Button, Input, …)
  features/chat/   chat view, composer, message bubbles, useChat hook
  features/auth/   auth form + RequireAuth route guard
  features/billing/ useBilling hook
  lib/ai/          provider-agnostic AI layer (mock, http) + types
  lib/auth/        provider-agnostic auth (mock, supabase) + context
  lib/billing/     provider-agnostic billing (mock, stripe, iap) + plans
  lib/platform.ts  web / ios / android / electron detection
  lib/utils.ts     cn() class merger
electron/          desktop main process + preload bridge
capacitor.config.ts   mobile config (webDir = dist)
electron-builder.json desktop packaging config
```

## Cross-platform builds

The same `dist/` web build powers all three targets. Two things make this work:
`base: './'` in [vite.config.ts](vite.config.ts) (relative asset URLs for `file://`)
and `HashRouter` in [src/App.tsx](src/App.tsx) (routing without a server).

### Desktop (Electron)

```bash
npm run electron:dev      # Vite + Electron with hot reload and devtools
npm run electron:build    # Build the web app, then package with electron-builder
```

Packaged installers (.dmg / .nsis / .AppImage) land in `release/`. The main
process is [electron/main.cjs](electron/main.cjs); a context-isolated bridge in
[electron/preload.cjs](electron/preload.cjs) exposes `window.desktop`.

### Mobile (Capacitor)

One-time native project setup (requires Xcode for iOS, Android Studio for Android):

```bash
npx cap add ios
npx cap add android
```

Then, after any web change:

```bash
npm run cap:ios       # build web → sync → open Xcode
npm run cap:android   # build web → sync → open Android Studio
npm run cap:sync      # build web → sync both platforms
```

Run/release from Xcode or Android Studio as usual. Per App Store / Play rules,
mobile billing uses in-app purchases — the billing layer switches to the IAP
client automatically (see the Billing section).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server (web) |
| `npm run build` | Typecheck + production web build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build |
| `npm run electron:dev` | Run the desktop app in dev |
| `npm run electron:build` | Package desktop installers |
| `npm run cap:sync` | Build web and sync to native projects |
| `npm run cap:ios` / `cap:android` | Build, sync, and open the native IDE |
