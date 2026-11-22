import { BarChart3, Users } from 'lucide-react'
import {
  TASK_CATEGORIES,
  TEAM_MEMBERS,
  type Task,
  type TaskCategory,
} from '../types/task'

interface SidebarWidgetsProps {
  tasks: Task[]
}

const BAR_COLORS: Record<TaskCategory, string> = {
  Backend: 'bg-indigo-600',
  Frontend: 'bg-sky-500',
  Infra: 'bg-emerald-500',
  UX: 'bg-purple-500',
}

export function SidebarWidgets({ tasks }: SidebarWidgetsProps) {
  const total = tasks.length

  return (
    <aside
      aria-label="Sprint analytics sidebar"
      data-testid="sidebar-widgets"
      className="space-y-4"
    >
      <section
        data-testid="category-breakdown-card"
        className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
      >
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
          <BarChart3 className="h-4 w-4 text-blue-600" />
          <span>Category Breakdown</span>
        </div>

        <div className="mt-4 space-y-3">
          {TASK_CATEGORIES.map((category) => {
            const categoryTasks = tasks.filter(
              (task) => task.category === category,
            )
            const count = categoryTasks.length
            const pct = total > 0 ? Math.round((count / total) * 100) : 0

            return (
              <div key={category}>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-700">{category}</span>
                  <span className="font-mono text-slate-500">
                    {count} ({pct}%)
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${BAR_COLORS[category]}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section
        data-testid="team-workload-card"
        className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
      >
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
          <Users className="h-4 w-4 text-blue-600" />
          <span>Team Workload</span>
        </div>

        <ul className="mt-3 divide-y divide-slate-100">
          {TEAM_MEMBERS.map((member) => {
            const assigned = tasks.filter(
              (task) => task.assignee === member.name,
            )
            const openCount = assigned.filter(
              (task) => task.status !== 'done',
            ).length

            return (
              <li
                key={member.name}
                className="flex items-center justify-between py-2.5 first:pt-1 last:pb-0"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${member.avatarColor}`}
                  >
                    {member.initials}
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-slate-800">
                      {member.name}
                    </p>
                    <p className="text-[11px] text-slate-500">{member.role}</p>
                  </div>
                </div>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                  {openCount} active
                </span>
              </li>
            )
          })}
        </ul>
      </section>
    </aside>
  )
}
