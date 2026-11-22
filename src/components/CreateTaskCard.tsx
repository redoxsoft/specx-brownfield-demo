import { Plus } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import {
  TASK_CATEGORIES,
  TEAM_MEMBERS,
  type CreateTaskPayload,
  type TaskCategory,
  type TaskPriority,
} from '../types/task'

interface CreateTaskCardProps {
  onCreateTask: (payload: CreateTaskPayload) => Promise<void>
}

export function CreateTaskCard({ onCreateTask }: CreateTaskCardProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState<TaskPriority>('medium')
  const [category, setCategory] = useState<TaskCategory>('Backend')
  const [assignee, setAssignee] = useState<string>(TEAM_MEMBERS[0].name)
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = title.trim()
    if (!trimmed || submitting) return

    setSubmitting(true)
    try {
      await onCreateTask({
        title: trimmed,
        description: description.trim(),
        priority,
        category,
        assignee,
      })
      setTitle('')
      setDescription('')
      setPriority('medium')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      data-testid="create-task-form"
      className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
    >
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="New engineering task title..."
            aria-label="Task title"
            data-testid="task-title-input"
            className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          />
          <button
            type="submit"
            disabled={submitting || title.trim().length === 0}
            aria-label="Create task"
            data-testid="create-task-button"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-xs transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            <Plus className="h-4 w-4" />
            <span>{submitting ? 'Adding...' : 'Add Task'}</span>
          </button>
        </div>

        <input
          type="text"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Optional context, acceptance note, or service scope..."
          aria-label="Task description"
          data-testid="task-description-input"
          className="rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs text-slate-700 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
        />

        <div className="flex flex-wrap items-center gap-2.5 pt-1 text-xs">
          <label className="flex items-center gap-1.5 font-medium text-slate-600">
            <span>Priority</span>
            <select
              value={priority}
              onChange={(event) => setPriority(event.target.value as TaskPriority)}
              aria-label="Task priority"
              data-testid="task-priority-select"
              className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-800 focus:border-blue-600 focus:outline-none"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </label>

          <label className="flex items-center gap-1.5 font-medium text-slate-600">
            <span>Category</span>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value as TaskCategory)}
              aria-label="Task category"
              data-testid="task-category-select"
              className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-800 focus:border-blue-600 focus:outline-none"
            >
              {TASK_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center gap-1.5 font-medium text-slate-600">
            <span>Assignee</span>
            <select
              value={assignee}
              onChange={(event) => setAssignee(event.target.value)}
              aria-label="Task assignee"
              data-testid="task-assignee-select"
              className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-800 focus:border-blue-600 focus:outline-none"
            >
              {TEAM_MEMBERS.map((member) => (
                <option key={member.name} value={member.name}>
                  {member.name}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
    </form>
  )
}
