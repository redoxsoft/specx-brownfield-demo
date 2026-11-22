import { useCallback, useEffect, useMemo, useState } from 'react'
import { taskApi, type TaskApiClient } from './api/taskApi'
import { AppFooter } from './components/AppFooter'
import { AppHeader } from './components/AppHeader'
import { CreateTaskCard } from './components/CreateTaskCard'
import { ErrorBanner } from './components/ErrorBanner'
import { KpiSummaryRow } from './components/KpiSummaryRow'
import { SidebarWidgets } from './components/SidebarWidgets'
import {
  TaskFilterBar,
  type CategoryFilterValue,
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
  const [categoryFilter, setCategoryFilter] =
    useState<CategoryFilterValue>('all')
  const [searchQuery, setSearchQuery] = useState('')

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
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Unable to create task.',
      )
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
      if (categoryFilter !== 'all' && task.category !== categoryFilter) {
        return false
      }
      if (query) {
        const matches =
          task.title.toLowerCase().includes(query) ||
          task.taskKey.toLowerCase().includes(query) ||
          task.assignee.toLowerCase().includes(query)
        if (!matches) return false
      }
      return true
    })
  }, [tasks, statusFilter, categoryFilter, searchQuery])

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <AppHeader searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 pt-6 sm:px-6">
        <KpiSummaryRow tasks={tasks} />

        {errorMessage && (
          <ErrorBanner
            message={errorMessage}
            onDismiss={() => setErrorMessage(null)}
          />
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <CreateTaskCard onCreateTask={handleCreateTask} />
            <TaskFilterBar
              statusFilter={statusFilter}
              categoryFilter={categoryFilter}
              visibleCount={filteredTasks.length}
              onStatusChange={setStatusFilter}
              onCategoryChange={setCategoryFilter}
            />
            <TaskListSection
              tasks={filteredTasks}
              loading={loading}
              onStatusChange={handleStatusChange}
            />
          </div>

          <div className="lg:col-span-4">
            <SidebarWidgets tasks={tasks} />
          </div>
        </div>
      </main>

      <AppFooter health={health} />
    </div>
  )
}
