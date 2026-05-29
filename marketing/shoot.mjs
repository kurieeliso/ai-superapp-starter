import puppeteer from 'puppeteer-core'

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const SITE = process.env.SHOOT_URL || 'https://ai-superapp-starter.vercel.app'
const OUT = new URL('.', import.meta.url).pathname

const AUTH = JSON.stringify({
  user: { id: 'demo-user', email: 'max@example.com', name: 'max' },
})
const BILLING = JSON.stringify({
  planId: 'team',
  status: 'active',
  renewsAt: Date.now() + 30 * 24 * 60 * 60 * 1000,
})

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  defaultViewport: { width: 1280, height: 800, deviceScaleFactor: 2 },
})

async function shot(name, { hash, mobile, seed, action } = {}) {
  const page = await browser.newPage()
  await page.setViewport(
    mobile
      ? { width: 390, height: 844, deviceScaleFactor: 3 }
      : { width: 1280, height: 800, deviceScaleFactor: 2 },
  )
  // Land on origin first so localStorage can be seeded for that origin.
  await page.goto(SITE + '/#/', { waitUntil: 'networkidle2' })
  if (seed) {
    await page.evaluate((s) => {
      for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v)
    }, seed)
    // Reload so the app boots WITH the session in React state. (If we changed
    // the route first, the guard would redirect to /login before the session
    // is read.)
    await page.reload({ waitUntil: 'networkidle2' })
    await sleep(400)
  }
  // Now navigate to the target route (same-document hash change). The guard
  // sees the session and renders instead of redirecting.
  if (hash && hash !== '/') {
    await page.evaluate((h) => {
      location.hash = '#' + h
    }, hash)
  }
  await sleep(900)
  if (action) await action(page)
  await page.screenshot({ path: OUT + name })
  console.log('saved', name)
  await page.close()
}

await shot('01-landing.png', {})
await shot('02-landing-mobile.png', { mobile: true })
await shot('03-chat.png', {
  hash: '/app',
  seed: { 'ai-starter.mock-auth': AUTH },
  action: async (page) => {
    // Type a question and let the mock response stream in fully.
    await page.type('textarea', 'How does this starter ship to mobile and desktop?')
    await sleep(200)
    const send = await page.$('button[aria-label="Send"]')
    if (send) await send.click()
    await sleep(6000)
  },
})
await shot('04-billing.png', {
  hash: '/app/billing',
  seed: { 'ai-starter.mock-auth': AUTH, 'ai-starter.mock-billing': BILLING },
})

await browser.close()
console.log('done')
