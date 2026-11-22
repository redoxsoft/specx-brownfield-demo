import { Calendar, Search } from 'lucide-react'
import { TEAM_MEMBERS } from '../types/task'
import { BrandLogo } from './BrandLogo'

interface AppHeaderProps {
  searchQuery: string
  onSearchChange: (value: string) => void
}

export function AppHeader({ searchQuery, onSearchChange }: AppHeaderProps) {
  return (
    <header
      className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur"
      data-testid="app-header"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-5">
          <BrandLogo />
          <div className="hidden h-6 w-px bg-slate-200 md:block" />
          <div
            className="hidden items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 md:flex"
            data-testid="active-sprint-badge"
          >
            <Calendar className="h-3.5 w-3.5 text-blue-600" />
            <span>Sprint 24 · Q4 Cloud Release</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search tasks, keys, owners..."
              aria-label="Search tasks"
              data-testid="header-search-input"
              className="w-56 rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 sm:w-64"
            />
          </div>

          <div
            className="hidden items-center -space-x-2 sm:flex"
            aria-label="Active team members"
            data-testid="header-team-avatars"
          >
            {TEAM_MEMBERS.map((member) => (
              <span
                key={member.name}
                title={`${member.name} — ${member.role}`}
                className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ring-2 ring-white ${member.avatarColor}`}
              >
                {member.initials}
              </span>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
