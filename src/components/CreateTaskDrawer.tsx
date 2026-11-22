import { X } from 'lucide-react'
import { useEffect } from 'react'
import type { CreateTaskPayload } from '../types/task'
import { CreateTaskCard } from './CreateTaskCard'
import { ErrorBanner } from './ErrorBanner'

interface CreateTaskDrawerProps {
  open: boolean
  errorMessage: string | null
  onClose: () => void
  onDismissError: () => void
  onCreateTask: (payload: CreateTaskPayload) => Promise<boolean>
}

export function CreateTaskDrawer({
  open,
  errorMessage,
  onClose,
  onDismissError,
  onCreateTask,
}: CreateTaskDrawerProps) {
  useEffect(() => {
    if (!open) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-40" data-testid="create-task-drawer">
      <button
        type="button"
        aria-label="Close add task panel"
        className="absolute inset-0 animate-[drawer-fade-in_180ms_ease-out] bg-slate-900/40"
        onClick={onClose}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-task-title"
        className="absolute inset-y-0 right-0 flex w-full max-w-md animate-[drawer-slide-in_220ms_ease-out] flex-col border-l border-slate-200 bg-white shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h2 id="add-task-title" className="text-sm font-semibold text-slate-900">
            New Task
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            data-testid="close-add-task-button"
            className="rounded-md p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {errorMessage && (
            <div className="mb-4">
              <ErrorBanner message={errorMessage} onDismiss={onDismissError} />
            </div>
          )}
          <CreateTaskCard onCreateTask={onCreateTask} />
        </div>
      </aside>
    </div>
  )
}
