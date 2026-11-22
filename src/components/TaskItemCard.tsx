import { useState } from 'react'
import {
  PRIORITY_LABELS,
  STATUS_LABELS,
  getMemberAvatar,
  type Task,
  type TaskCategory,
  type TaskPriority,
  type TaskStatus,
} from '../types/task'

interface TaskItemCardProps {
  task: Task
  compact: boolean
  onStatusChange: (id: string, status: TaskStatus) => Promise<void>
}

const PRIORITY_STYLES: Record<TaskPriority, string> = {
  high: 'bg-rose-50 text-rose-700 ring-rose-600/20',
  medium: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  low: 'bg-slate-100 text-slate-600 ring-slate-500/20',
}

const CATEGORY_STYLES: Record<TaskCategory, string> = {
  Backend: 'bg-indigo-50 text-indigo-700 ring-indigo-600/20',
  Frontend: 'bg-sky-50 text-sky-700 ring-sky-600/20',
  Infra: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  UX: 'bg-purple-50 text-purple-700 ring-purple-600/20',
}

const STATUS_SELECT_STYLES: Record<TaskStatus, string> = {
  todo: 'border-slate-200 bg-slate-50 text-slate-700',
  in_progress: 'border-blue-200 bg-blue-50 text-blue-700',
  done: 'border-emerald-200 bg-emerald-50 text-emerald-700',
}

export function TaskItemCard({
  task,
  compact,
  onStatusChange,
}: TaskItemCardProps) {
  const [updating, setUpdating] = useState(false)
  const isDone = task.status === 'done'
  const avatar = getMemberAvatar(task.assignee)

  async function handleSelectChange(nextStatus: TaskStatus) {
    if (updating || nextStatus === task.status) return
    setUpdating(true)
    try {
      await onStatusChange(task.id, nextStatus)
    } finally {
      setUpdating(false)
    }
  }

  return (
    <li
      data-testid="task-item-card"
      className={`px-4 py-3.5 transition ${
        isDone ? 'bg-slate-50' : 'bg-white hover:bg-slate-50'
      }`}
    >
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              data-testid="task-key-badge"
              className="font-mono text-xs font-semibold text-slate-500"
            >
              {task.taskKey}
            </span>
            <span
              data-testid="task-category-badge"
              className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ring-1 ring-inset ${CATEGORY_STYLES[task.category]}`}
            >
              {task.category}
            </span>
            <span
              data-testid="task-priority-badge"
              className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ring-1 ring-inset ${PRIORITY_STYLES[task.priority]}`}
            >
              {PRIORITY_LABELS[task.priority]}
            </span>
          </div>

          <h3
            className={`mt-1.5 text-sm font-semibold ${
              isDone ? 'text-slate-500 line-through' : 'text-slate-900'
            }`}
          >
            {task.title}
          </h3>

          {!compact && task.description && (
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              {task.description}
            </p>
          )}
        </div>

        <div className="flex shrink-0 items-center justify-between gap-3 sm:justify-end">
          <div
            className="flex items-center gap-2"
            title={`Assigned to ${task.assignee}`}
          >
            <span
              className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold ${avatar.avatarColor}`}
            >
              {avatar.initials}
            </span>
            <span className="text-xs font-medium text-slate-600">
              {task.assignee}
            </span>
          </div>

          <select
            value={task.status}
            disabled={updating}
            aria-label={`Status for ${task.taskKey}`}
            data-testid={`task-status-select-${task.taskKey}`}
            onChange={(event) =>
              void handleSelectChange(event.target.value as TaskStatus)
            }
            className={`rounded-lg border px-2.5 py-1 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-600/20 disabled:opacity-50 ${STATUS_SELECT_STYLES[task.status]}`}
          >
            {(Object.keys(STATUS_LABELS) as TaskStatus[]).map((statusKey) => (
              <option key={statusKey} value={statusKey}>
                {STATUS_LABELS[statusKey]}
              </option>
            ))}
          </select>
        </div>
      </div>
    </li>
  )
}
