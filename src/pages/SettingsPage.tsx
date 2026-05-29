import { useAuth, isUsingRealAuth } from '@/lib/auth'
import { getPlatform } from '@/lib/platform'

const PLATFORM_LABEL: Record<string, string> = {
  web: 'Web',
  ios: 'iOS (Capacitor)',
  android: 'Android (Capacitor)',
  electron: 'Desktop (Electron)',
}

export function SettingsPage() {
  const { session } = useAuth()
  const user = session?.user
  const platform = getPlatform()
  const desktop = window.desktop

  return (
    <div className="mx-auto max-w-2xl px-6 py-10">
      <h1 className="text-2xl font-semibold">Settings</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Your account details.
      </p>

      <div className="mt-6 space-y-4 rounded-2xl border border-border bg-card p-6">
        <Row label="Name" value={user?.name || '—'} />
        <Row label="Email" value={user?.email || '—'} />
        <Row label="User ID" value={user?.id || '—'} />
        <Row
          label="Auth backend"
          value={isUsingRealAuth() ? 'Supabase' : 'Mock (demo)'}
        />
        <Row label="Platform" value={PLATFORM_LABEL[platform] ?? platform} />
        {desktop && (
          <Row label="Electron" value={`v${desktop.versions.electron}`} />
        )}
      </div>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="truncate font-medium">{value}</span>
    </div>
  )
}
