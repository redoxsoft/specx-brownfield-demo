export const TASK_STATUSES = ['todo', 'in_progress', 'done'] as const
export type TaskStatus = (typeof TASK_STATUSES)[number]

export const TASK_PRIORITIES = ['low', 'medium', 'high'] as const
export type TaskPriority = (typeof TASK_PRIORITIES)[number]

export const TASK_CATEGORIES = ['Backend', 'Frontend', 'Infra', 'UX'] as const
export type TaskCategory = (typeof TASK_CATEGORIES)[number]

export const TEAM_ASSIGNEES = [
  'Maya Chen',
  'Alex Rivera',
  'Priya Patel',
  'Jordan Kim',
] as const
export type TeamAssignee = (typeof TEAM_ASSIGNEES)[number]

export interface Task {
  id: string
  taskKey: string
  title: string
  description: string
  status: TaskStatus
  priority: TaskPriority
  category: TaskCategory
  assignee: string
  createdAt: string
  updatedAt: string
}

export interface TaskFilterQuery {
  status?: TaskStatus
  category?: TaskCategory
  q?: string
}

export interface CreateTaskInput {
  title: string
  description?: string
  priority?: TaskPriority
  category?: TaskCategory
  assignee?: string
}

export interface UpdateTaskPatch {
  title?: string
  description?: string
  status?: TaskStatus
  priority?: TaskPriority
  category?: TaskCategory
  assignee?: string
}

export class DomainValidationError extends Error {
  constructor(
    public readonly code: string,
    message: string,
  ) {
    super(message)
    this.name = 'DomainValidationError'
  }
}

function parseEnum<T extends string>(
  value: unknown,
  allowed: readonly T[],
  fieldName: string,
): T {
  if (typeof value !== 'string' || !allowed.includes(value as T)) {
    throw new DomainValidationError(
      'VALIDATION_ERROR',
      `Invalid ${fieldName}. Expected one of: ${allowed.join(', ')}.`,
    )
  }
  return value as T
}

export function validateTaskFilterQuery(raw: Record<string, unknown>): TaskFilterQuery {
  const filter: TaskFilterQuery = {}
  if (raw.status !== undefined && raw.status !== '') {
    filter.status = parseEnum(raw.status, TASK_STATUSES, 'status')
  }
  if (raw.category !== undefined && raw.category !== '') {
    filter.category = parseEnum(raw.category, TASK_CATEGORIES, 'category')
  }
  if (typeof raw.q === 'string' && raw.q.trim().length > 0) {
    filter.q = raw.q.trim()
  }
  return filter
}

export function validateCreateTaskInput(raw: unknown): Required<CreateTaskInput> {
  const body = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>

  if (typeof body.title !== 'string' || body.title.trim().length === 0) {
    throw new DomainValidationError('VALIDATION_ERROR', 'Task title is required.')
  }
  const title = body.title.trim()
  if (title.length > 140) {
    throw new DomainValidationError(
      'VALIDATION_ERROR',
      'Task title must be 140 characters or fewer.',
    )
  }

  const description =
    typeof body.description === 'string' ? body.description.trim() : ''
  if (description.length > 500) {
    throw new DomainValidationError(
      'VALIDATION_ERROR',
      'Task description must be 500 characters or fewer.',
    )
  }

  const priority =
    body.priority !== undefined
      ? parseEnum(body.priority, TASK_PRIORITIES, 'priority')
      : 'medium'

  const category =
    body.category !== undefined
      ? parseEnum(body.category, TASK_CATEGORIES, 'category')
      : 'Backend'

  const assignee =
    typeof body.assignee === 'string' && body.assignee.trim().length > 0
      ? body.assignee.trim()
      : TEAM_ASSIGNEES[0]

  return { title, description, priority, category, assignee }
}

export function validateUpdateTaskPatch(raw: unknown): UpdateTaskPatch {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    throw new DomainValidationError(
      'VALIDATION_ERROR',
      'PATCH body must be a JSON object with at least one updatable field.',
    )
  }

  const body = raw as Record<string, unknown>
  const patch: UpdateTaskPatch = {}

  if (body.title !== undefined) {
    if (typeof body.title !== 'string' || body.title.trim().length === 0) {
      throw new DomainValidationError('VALIDATION_ERROR', 'Task title cannot be empty.')
    }
    patch.title = body.title.trim()
  }

  if (body.description !== undefined) {
    if (typeof body.description !== 'string') {
      throw new DomainValidationError('VALIDATION_ERROR', 'Description must be a string.')
    }
    patch.description = body.description.trim()
  }

  if (body.status !== undefined) {
    patch.status = parseEnum(body.status, TASK_STATUSES, 'status')
  }

  if (body.priority !== undefined) {
    patch.priority = parseEnum(body.priority, TASK_PRIORITIES, 'priority')
  }

  if (body.category !== undefined) {
    patch.category = parseEnum(body.category, TASK_CATEGORIES, 'category')
  }

  if (body.assignee !== undefined) {
    if (typeof body.assignee !== 'string' || body.assignee.trim().length === 0) {
      throw new DomainValidationError('VALIDATION_ERROR', 'Assignee cannot be empty.')
    }
    patch.assignee = body.assignee.trim()
  }

  if (Object.keys(patch).length === 0) {
    throw new DomainValidationError(
      'VALIDATION_ERROR',
      'Provide at least one valid field to update.',
    )
  }

  return patch
}
