import { Plus } from 'lucide-react'
import { useState, type FormEvent, type ReactNode } from 'react'
import {
  TASK_CATEGORIES,
  TEAM_MEMBERS,
  type CreateTaskPayload,
  type TaskCategory,
  type TaskPriority,
} from '../types/task'

interface CreateTaskCardProps {
  onCreateTask: (payload: CreateTaskPayload) => Promise<boolean>
}

const controlClassName =
  'h-9 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20'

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
      const created = await onCreateTask({
        title: trimmed,
        description: description.trim(),
        priority,
        category,
        assignee,
      })
      if (!created) return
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
      className="space-y-3"
    >
        <FormField label="Title">
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Task title"
            aria-label="Task title"
            autoFocus
            data-testid="task-title-input"
            className={controlClassName}
          />
        </FormField>

        <FormField label="Description">
          <input
            type="text"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Optional context or scope"
            aria-label="Task description"
            data-testid="task-description-input"
            className={controlClassName}
          />
        </FormField>

        <div className="grid grid-cols-2 gap-3">
          <FormField label="Priority">
            <select
              value={priority}
              onChange={(event) =>
                setPriority(event.target.value as TaskPriority)
              }
              aria-label="Task priority"
              data-testid="task-priority-select"
              className={controlClassName}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </FormField>

          <FormField label="Category">
            <select
              value={category}
              onChange={(event) =>
                setCategory(event.target.value as TaskCategory)
              }
              aria-label="Task category"
              data-testid="task-category-select"
              className={controlClassName}
            >
              {TASK_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        <FormField label="Assignee">
          <select
            value={assignee}
            onChange={(event) => setAssignee(event.target.value)}
            aria-label="Task assignee"
            data-testid="task-assignee-select"
            className={controlClassName}
          >
            {TEAM_MEMBERS.map((member) => (
              <option key={member.name} value={member.name}>
                {member.name}
              </option>
            ))}
          </select>
        </FormField>

        <button
          type="submit"
          disabled={submitting || title.trim().length === 0}
          aria-label="Create task"
          data-testid="create-task-button"
          className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white shadow-xs transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          <Plus className="h-4 w-4" />
          <span>{submitting ? 'Adding...' : 'Add Task'}</span>
        </button>
    </form>
  )
}

function FormField({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex min-w-0 flex-col gap-1.5">
      <span className="text-xs font-medium text-slate-600">{label}</span>
      {children}
    </label>
  )
}
