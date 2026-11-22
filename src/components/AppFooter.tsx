import { Database } from 'lucide-react'
import type { HealthInfo } from '../types/task'
import { BrandLogo } from './BrandLogo'

interface AppFooterProps {
  health: HealthInfo | null
}

export function AppFooter({ health }: AppFooterProps) {
  const connected = health?.status === 'ok'

  return (
    <footer
      data-testid="app-footer"
      className="mt-12 border-t border-slate-200 bg-white"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:px-6">
        <div className="flex items-center gap-3">
          <BrandLogo compact />
          <span>·</span>
          <span>© 2026 Acme Cloud Inc. Internal Engineering Workspace</span>
        </div>

        <div className="flex items-center gap-3">
          <span
            data-testid="footer-api-status"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 font-medium text-slate-700"
          >
            <span
              className={`h-2 w-2 rounded-full ${
                connected ? 'bg-emerald-500' : 'bg-amber-400'
              }`}
            />
            <Database className="h-3.5 w-3.5 text-slate-500" />
            <span>
              {connected
                ? `REST API · SQLite (${health.version})`
                : 'REST API · Ready'}
            </span>
          </span>
        </div>
      </div>
    </footer>
  )
}
