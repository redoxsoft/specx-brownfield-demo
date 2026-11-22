import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { App } from '../src/App'
import type { TaskApiClient } from '../src/api/taskApi'
import type { CreateTaskPayload, Task, UpdateTaskPayload } from '../src/types/task'

const SAMPLE_TASKS: Task[] = [
  {
    id: 'task-101',
    taskKey: 'PLS-101',
    title: 'Migrate webhook signature verification',
    description: 'Rotate legacy webhook tokens.',
    status: 'done',
    priority: 'high',
    category: 'Backend',
    assignee: 'Maya Chen',
    createdAt: '2026-11-20T09:00:00.000Z',
    updatedAt: '2026-11-20T12:00:00.000Z',
  },
  {
    id: 'task-102',
    taskKey: 'PLS-102',
    title: 'Add latency chart to health drawer',
    description: 'Show p95 latency curve.',
    status: 'in_progress',
    priority: 'medium',
    category: 'Frontend',
    assignee: 'Alex Rivera',
    createdAt: '2026-11-21T10:00:00.000Z',
    updatedAt: '2026-11-21T11:00:00.000Z',
  },
]

function createFakeClient(initial: Task[] = SAMPLE_TASKS): TaskApiClient {
  let items = [...initial]
  return {
    getHealth: vi.fn(async () => ({
      service: 'pulseboard-api',
      storage: 'sqlite',
      status: 'ok',
      version: '1.0.0',
    })),
    listTasks: vi.fn(async () => [...items]),
    getTask: vi.fn(async (id: string) => {
      const found = items.find((item) => item.id === id)
      if (!found) throw new Error('Task not found.')
      return found
    }),
    createTask: vi.fn(async (payload: CreateTaskPayload) => {
      const created: Task = {
        id: `task-${100 + items.length + 1}`,
        taskKey: `PLS-${100 + items.length + 1}`,
        title: payload.title,
        description: payload.description ?? '',
        status: 'todo',
        priority: payload.priority,
        category: payload.category,
        assignee: payload.assignee,
        createdAt: '2026-11-22T10:00:00.000Z',
        updatedAt: '2026-11-22T10:00:00.000Z',
      }
      items = [created, ...items]
      return created
    }),
    updateTask: vi.fn(async (id: string, patch: UpdateTaskPayload) => {
      const target = items.find((item) => item.id === id)
      if (!target) throw new Error('Task not found.')
      const updated: Task = { ...target, ...patch }
      items = items.map((item) => (item.id === id ? updated : item))
      return updated
    }),
  } as unknown as TaskApiClient
}

describe('PulseBoard Dashboard UI', () => {
  it('renders branded header, KPI metrics, sidebar widgets, and footer status', async () => {
    render(<App client={createFakeClient()} />)

    expect(await screen.findByText('Migrate webhook signature verification')).toBeInTheDocument()
    expect(screen.getByTestId('app-header')).toBeInTheDocument()
    expect(within(screen.getByTestId('kpi-total-tasks')).getByText('2')).toBeInTheDocument()
    expect(screen.getByTestId('sidebar-widgets')).toBeInTheDocument()
    expect(screen.getByTestId('footer-api-status')).toHaveTextContent('REST API · SQLite (1.0.0)')
  })

  it('creates a new task and filters tasks by status tab', async () => {
    const user = userEvent.setup()
    render(<App client={createFakeClient()} />)

    await screen.findByText('Migrate webhook signature verification')

    await user.click(screen.getByTestId('open-add-task-button'))
    expect(screen.getByRole('dialog', { name: 'New Task' })).toBeInTheDocument()

    await user.type(
      screen.getByTestId('task-title-input'),
      'Configure S3 backup lifecycle policy',
    )
    await user.selectOptions(screen.getByTestId('task-priority-select'), 'high')
    await user.selectOptions(screen.getByTestId('task-category-select'), 'Infra')
    await user.click(screen.getByTestId('create-task-button'))

    expect(
      await screen.findByText('Configure S3 backup lifecycle policy'),
    ).toBeInTheDocument()
    expect(screen.queryByRole('dialog', { name: 'New Task' })).not.toBeInTheDocument()

    await user.click(screen.getByTestId('filter-status-done'))
    expect(screen.getByText('Migrate webhook signature verification')).toBeInTheDocument()
    expect(
      screen.queryByText('Configure S3 backup lifecycle policy'),
    ).not.toBeInTheDocument()
  })

  it('updates task status via PATCH and displays accessible alert banner on API failure', async () => {
    const user = userEvent.setup()
    const client = createFakeClient()
    vi.mocked(client.updateTask).mockRejectedValueOnce(
      new Error('Database write locked.'),
    )

    render(<App client={client} />)
    await screen.findByText('Add latency chart to health drawer')

    await user.selectOptions(
      screen.getByTestId('task-status-select-PLS-102'),
      'done',
    )

    const banner = await screen.findByRole('alert')
    expect(banner).toHaveTextContent('Database write locked.')

    await user.click(screen.getByTestId('dismiss-error-button'))
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})
