import type {
  ApiErrorEnvelope,
  ApiSuccessEnvelope,
  CreateTaskPayload,
  HealthInfo,
  Task,
  TaskQueryParams,
  UpdateTaskPayload,
} from '../types/task'

export class TaskApiClient {
  constructor(private readonly baseUrl = '/api') {}

  async getHealth(): Promise<HealthInfo> {
    return this.request<HealthInfo>('/health')
  }

  async listTasks(query: TaskQueryParams = {}): Promise<Task[]> {
    const search = new URLSearchParams()
    if (query.status) search.set('status', query.status)
    if (query.category) search.set('category', query.category)
    if (query.q) search.set('q', query.q)

    const qs = search.toString()
    const path = qs ? `/tasks?${qs}` : '/tasks'
    return this.request<Task[]>(path)
  }

  async getTask(id: string): Promise<Task> {
    return this.request<Task>(`/tasks/${encodeURIComponent(id)}`)
  }

  async createTask(payload: CreateTaskPayload): Promise<Task> {
    return this.request<Task>('/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
  }

  async updateTask(id: string, patch: UpdateTaskPayload): Promise<Task> {
    return this.request<Task>(`/tasks/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patch),
    })
  }

  protected async request<T>(path: string, init?: RequestInit): Promise<T> {
    const response = await fetch(`${this.baseUrl}${path}`, init)

    if (response.status === 204) {
      return undefined as T
    }

    const payload = (await response.json()) as
      | ApiSuccessEnvelope<T>
      | ApiErrorEnvelope

    if (!response.ok || 'error' in payload) {
      const message =
        'error' in payload ? payload.error.message : 'Request failed.'
      throw new Error(message)
    }

    return payload.data
  }
}

export const taskApi = new TaskApiClient()
