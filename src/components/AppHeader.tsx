import { Plus, Search } from 'lucide-react'
import { TEAM_MEMBERS } from '../types/task'
import { BrandLogo } from './BrandLogo'

interface AppHeaderProps {
  searchQuery: string
  onSearchChange: (value: string) => void
  addTaskOpen: boolean
  onAddTask: () => void
}

export function AppHeader({
  searchQuery,
  onSearchChange,
  addTaskOpen,
  onAddTask,
}: AppHeaderProps) {
  return (
    <header
      className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur"
      data-testid="app-header"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <BrandLogo />

        <div className="flex items-center gap-3">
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

          <button
            type="button"
            onClick={onAddTask}
            aria-haspopup="dialog"
            aria-expanded={addTaskOpen}
            aria-label="Add task"
            data-testid="open-add-task-button"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-slate-900 px-3 text-sm font-semibold text-white shadow-xs transition hover:bg-slate-800"
          >
            <Plus className="h-4 w-4" />
            <span>Add Task</span>
          </button>
        </div>
      </div>
    </header>
  )
}
