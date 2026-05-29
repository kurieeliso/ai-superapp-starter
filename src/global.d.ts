export {}

declare global {
  interface Window {
    /** Exposed by electron/preload.cjs when running in the desktop app. */
    desktop?: {
      isElectron: true
      platform: string
      versions: { electron: string; chrome: string; node: string }
    }
  }
}
