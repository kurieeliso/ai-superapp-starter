import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'app.aisuperapp.starter',
  appName: 'AI Superapp',
  // Capacitor serves the built web assets from this directory.
  webDir: 'dist',
  // Uncomment for live reload on a device during development:
  // server: { url: 'http://192.168.1.10:5173', cleartext: true },
}

export default config
