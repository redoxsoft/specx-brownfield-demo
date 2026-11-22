import { Inbox } from 'lucide-react'
import type { Task, TaskStatus } from '../types/task'
import { TaskItemCard } from './TaskItemCard'

interface TaskListSectionProps {
  tasks: Task[]
  loading: boolean
  compact: boolean
  onStatusChange: (id: string, status: TaskStatus) => Promise<void>
}

export function TaskListSection({
  tasks,
  loading,
  compact,
  onStatusChange,
}: TaskListSectionProps) {
  if (loading) {
    return (
      <div
        data-testid="task-list-loading"
        className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500"
      >
        Loading sprint tasks...
      </div>
    )
  }

  if (tasks.length === 0) {
    return (
      <div
        data-testid="empty-task-list"
        className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center"
      >
        <div className="rounded-full bg-slate-100 p-3 text-slate-500">
          <Inbox className="h-5 w-5" />
        </div>
        <h3 className="mt-3 text-sm font-semibold text-slate-900">
          No matching tasks
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          Adjust your filters or add a new task.
        </p>
      </div>
    )
  }

  return (
    <ul
      data-testid="task-list"
      className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs"
    >
      {tasks.map((task) => (
        <TaskItemCard
          key={task.id}
          task={task}
          compact={compact}
          onStatusChange={onStatusChange}
        />
      ))}
    </ul>
  )
}
