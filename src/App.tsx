import { Calendar } from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { taskApi, type TaskApiClient } from './api/taskApi'
import { AppFooter } from './components/AppFooter'
import { AppHeader } from './components/AppHeader'
import { CreateTaskDrawer } from './components/CreateTaskDrawer'
import { ErrorBanner } from './components/ErrorBanner'
import { KpiSummaryRow } from './components/KpiSummaryRow'
import { SidebarWidgets } from './components/SidebarWidgets'
import {
  TaskFilterBar,
  type ListDensity,
  type StatusFilterValue,
} from './components/TaskFilterBar'
import { TaskListSection } from './components/TaskListSection'
import type {
  CreateTaskPayload,
  HealthInfo,
  Task,
  TaskStatus,
} from './types/task'

interface AppProps {
  client?: TaskApiClient
}

export function App({ client = taskApi }: AppProps) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [health, setHealth] = useState<HealthInfo | null>(null)
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const [statusFilter, setStatusFilter] = useState<StatusFilterValue>('all')
  const [listDensity, setListDensity] = useState<ListDensity>('compact')
  const [searchQuery, setSearchQuery] = useState('')
  const [addTaskOpen, setAddTaskOpen] = useState(false)
  const closeAddTask = useCallback(() => setAddTaskOpen(false), [])

  const loadWorkspace = useCallback(async () => {
    try {
      setErrorMessage(null)
      const [items, healthInfo] = await Promise.all([
        client.listTasks(),
        client.getHealth().catch(() => null),
      ])
      setTasks(items)
      setHealth(healthInfo)
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Unable to load sprint tasks.',
      )
    } finally {
      setLoading(false)
    }
  }, [client])

  useEffect(() => {
    void loadWorkspace()
  }, [loadWorkspace])

  async function handleCreateTask(payload: CreateTaskPayload) {
    try {
      setErrorMessage(null)
      const created = await client.createTask(payload)
      setTasks((prev) => [created, ...prev])
      return true
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Unable to create task.',
      )
      return false
    }
  }

  async function handleStatusChange(id: string, status: TaskStatus) {
    try {
      setErrorMessage(null)
      const updated = await client.updateTask(id, { status })
      setTasks((prev) =>
        prev.map((task) => (task.id === updated.id ? updated : task)),
      )
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Unable to update task status.',
      )
    }
  }

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return tasks.filter((task) => {
      if (statusFilter !== 'all' && task.status !== statusFilter) return false
      if (query) {
        const matches =
          task.title.toLowerCase().includes(query) ||
          task.taskKey.toLowerCase().includes(query) ||
          task.assignee.toLowerCase().includes(query)
        if (!matches) return false
      }
      return true
    })
  }, [tasks, statusFilter, searchQuery])

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <AppHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        addTaskOpen={addTaskOpen}
        onAddTask={() => setAddTaskOpen(true)}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 pt-6 sm:px-6">
        <KpiSummaryRow tasks={tasks} />

        {errorMessage && !addTaskOpen && (
          <ErrorBanner
            message={errorMessage}
            onDismiss={() => setErrorMessage(null)}
          />
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <TaskFilterBar
              statusFilter={statusFilter}
              density={listDensity}
              visibleCount={filteredTasks.length}
              onStatusChange={setStatusFilter}
              onDensityChange={setListDensity}
            />
            <TaskListSection
              tasks={filteredTasks}
              loading={loading}
              compact={listDensity === 'compact'}
              onStatusChange={handleStatusChange}
            />
          </div>

          <div className="space-y-4 lg:col-span-4">
            <div
              className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
              data-testid="active-sprint-badge"
            >
              <Calendar className="h-3.5 w-3.5 text-blue-600" />
              <span>Sprint 24 · Q4 Cloud Release</span>
            </div>
            <SidebarWidgets tasks={tasks} />
          </div>
        </div>
      </main>

      <CreateTaskDrawer
        open={addTaskOpen}
        errorMessage={errorMessage}
        onClose={closeAddTask}
        onDismissError={() => setErrorMessage(null)}
        onCreateTask={async (payload) => {
          const created = await handleCreateTask(payload)
          if (created) closeAddTask()
          return created
        }}
      />

      <AppFooter health={health} />
    </div>
  )
}
