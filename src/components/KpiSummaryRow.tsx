import { AlertTriangle, CheckCircle2, Clock, Layers } from 'lucide-react'
import type { Task } from '../types/task'

interface KpiSummaryRowProps {
  tasks: Task[]
}

export function KpiSummaryRow({ tasks }: KpiSummaryRowProps) {
  const total = tasks.length
  const inProgress = tasks.filter((task) => task.status === 'in_progress').length
  const completed = tasks.filter((task) => task.status === 'done').length
  const highPriorityOpen = tasks.filter(
    (task) => task.priority === 'high' && task.status !== 'done',
  ).length
  const completionPct = total > 0 ? Math.round((completed / total) * 100) : 0

  return (
    <section
      aria-label="Sprint summary metrics"
      data-testid="kpi-summary-row"
      className="grid grid-cols-2 gap-4 lg:grid-cols-4"
    >
      <div
        className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
        data-testid="kpi-total-tasks"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Total Tasks
          </span>
          <span className="rounded-lg bg-slate-100 p-2 text-slate-600">
            <Layers className="h-4 w-4" />
          </span>
        </div>
        <p className="mt-2 text-2xl font-bold text-slate-900">{total}</p>
        <p className="mt-1 text-xs text-slate-500">Tracked in active sprint</p>
      </div>

      <div
        className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
        data-testid="kpi-in-progress"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
            In Progress
          </span>
          <span className="rounded-lg bg-blue-50 p-2 text-blue-600">
            <Clock className="h-4 w-4" />
          </span>
        </div>
        <p className="mt-2 text-2xl font-bold text-slate-900">{inProgress}</p>
        <p className="mt-1 text-xs text-slate-500">Actively owned by engineers</p>
      </div>

      <div
        className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
        data-testid="kpi-completed"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Completed
          </span>
          <span className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
            <CheckCircle2 className="h-4 w-4" />
          </span>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <p className="text-2xl font-bold text-slate-900">{completed}</p>
          <span className="text-xs font-semibold text-emerald-600">
            {completionPct}%
          </span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all"
            style={{ width: `${completionPct}%` }}
          />
        </div>
      </div>

      <div
        className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
        data-testid="kpi-high-priority"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
            High Priority Open
          </span>
          <span className="rounded-lg bg-rose-50 p-2 text-rose-600">
            <AlertTriangle className="h-4 w-4" />
          </span>
        </div>
        <p className="mt-2 text-2xl font-bold text-slate-900">
          {highPriorityOpen}
        </p>
        <p className="mt-1 text-xs text-slate-500">Requires attention before freeze</p>
      </div>
    </section>
  )
}
