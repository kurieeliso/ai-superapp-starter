export type Platform = 'web' | 'ios' | 'android' | 'electron'

interface CapacitorGlobal {
  isNativePlatform?: () => boolean
  getPlatform?: () => string
}

/**
 * Detects the runtime target. Used across the starter to branch behavior that
 * legitimately differs per platform (e.g. billing must use in-app purchases on
 * iOS/Android per app-store rules, but Stripe on web/desktop).
 */
export function getPlatform(): Platform {
  if (typeof window === 'undefined') return 'web'

  const cap = (window as { Capacitor?: CapacitorGlobal }).Capacitor
  if (cap?.isNativePlatform?.()) {
    const name = cap.getPlatform?.()
    if (name === 'ios') return 'ios'
    if (name === 'android') return 'android'
  }

  if (/electron/i.test(navigator.userAgent)) return 'electron'

  return 'web'
}

export const isMobile = () => {
  const p = getPlatform()
  return p === 'ios' || p === 'android'
}

export const isDesktop = () => getPlatform() === 'electron'
export const isWeb = () => getPlatform() === 'web'
