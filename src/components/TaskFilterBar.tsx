import {
  TASK_CATEGORIES,
  type TaskCategory,
  type TaskStatus,
} from '../types/task'

export type StatusFilterValue = 'all' | TaskStatus
export type CategoryFilterValue = 'all' | TaskCategory

interface TaskFilterBarProps {
  statusFilter: StatusFilterValue
  categoryFilter: CategoryFilterValue
  visibleCount: number
  onStatusChange: (value: StatusFilterValue) => void
  onCategoryChange: (value: CategoryFilterValue) => void
}

const STATUS_TABS: ReadonlyArray<{ value: StatusFilterValue; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'todo', label: 'To Do' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'done', label: 'Done' },
]

export function TaskFilterBar({
  statusFilter,
  categoryFilter,
  visibleCount,
  onStatusChange,
  onCategoryChange,
}: TaskFilterBarProps) {
  return (
    <div
      data-testid="task-filter-bar"
      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 shadow-xs"
    >
      <div
        role="tablist"
        aria-label="Filter tasks by status"
        className="flex flex-wrap items-center gap-1"
      >
        {STATUS_TABS.map((tab) => {
          const active = statusFilter === tab.value
          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={`Filter status ${tab.label}`}
              data-testid={`filter-status-${tab.value}`}
              onClick={() => onStatusChange(tab.value)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                active
                  ? 'bg-slate-900 text-white shadow-2xs'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      <div className="flex items-center gap-3">
        <select
          value={categoryFilter}
          onChange={(event) =>
            onCategoryChange(event.target.value as CategoryFilterValue)
          }
          aria-label="Filter tasks by category"
          data-testid="filter-category-select"
          className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:border-blue-600 focus:outline-none"
        >
          <option value="all">All Categories</option>
          {TASK_CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <span
          className="text-xs font-medium text-slate-500"
          data-testid="visible-task-count"
        >
          {visibleCount} {visibleCount === 1 ? 'task' : 'tasks'}
        </span>
      </div>
    </div>
  )
}
