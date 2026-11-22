import { randomUUID } from 'node:crypto'
import type { DatabaseSync } from 'node:sqlite'
import type {
  CreateTaskInput,
  Task,
  TaskCategory,
  TaskFilterQuery,
  TaskPriority,
  TaskStatus,
  UpdateTaskPatch,
} from '../domain/Task.js'

interface TaskRow {
  id: string
  seq: number
  task_key: string
  title: string
  description: string
  status: TaskStatus
  priority: TaskPriority
  category: TaskCategory
  assignee: string
  created_at: string
  updated_at: string
}

function mapRowToTask(row: TaskRow): Task {
  return {
    id: row.id,
    taskKey: row.task_key,
    title: row.title,
    description: row.description,
    status: row.status,
    priority: row.priority,
    category: row.category,
    assignee: row.assignee,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}

export class TaskRepository {
  constructor(private readonly db: DatabaseSync) {}

  list(filter: TaskFilterQuery = {}): Task[] {
    const conditions: string[] = []
    const params: string[] = []

    if (filter.status) {
      conditions.push('status = ?')
      params.push(filter.status)
    }
    if (filter.category) {
      conditions.push('category = ?')
      params.push(filter.category)
    }
    if (filter.q) {
      conditions.push('(LOWER(title) LIKE ? OR LOWER(task_key) LIKE ? OR LOWER(assignee) LIKE ?)')
      const pattern = `%${filter.q.toLowerCase()}%`
      params.push(pattern, pattern, pattern)
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : ''
    const rows = this.db
      .prepare(`SELECT * FROM tasks ${whereClause} ORDER BY seq DESC`)
      .all(...params) as unknown as TaskRow[]

    return rows.map(mapRowToTask)
  }

  findById(id: string): Task | null {
    const row = this.db
      .prepare('SELECT * FROM tasks WHERE id = ?')
      .get(id) as unknown as TaskRow | undefined
    return row ? mapRowToTask(row) : null
  }

  create(input: Required<CreateTaskInput>): Task {
    const maxRow = this.db
      .prepare('SELECT COALESCE(MAX(seq), 100) AS maxSeq FROM tasks')
      .get() as { maxSeq: number }

    const nextSeq = maxRow.maxSeq + 1
    const id = randomUUID()
    const taskKey = `PLS-${nextSeq}`
    const now = new Date().toISOString()

    this.db
      .prepare(
        `INSERT INTO tasks (
          id, seq, task_key, title, description, status, priority, category, assignee, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, 'todo', ?, ?, ?, ?, ?)`,
      )
      .run(
        id,
        nextSeq,
        taskKey,
        input.title,
        input.description,
        input.priority,
        input.category,
        input.assignee,
        now,
        now,
      )

    const created = this.findById(id)
    if (!created) {
      throw new Error('Failed to load newly created task')
    }
    return created
  }

  update(id: string, patch: UpdateTaskPatch): Task | null {
    const existing = this.findById(id)
    if (!existing) {
      return null
    }

    const updatedTitle = patch.title ?? existing.title
    const updatedDescription = patch.description ?? existing.description
    const updatedStatus = patch.status ?? existing.status
    const updatedPriority = patch.priority ?? existing.priority
    const updatedCategory = patch.category ?? existing.category
    const updatedAssignee = patch.assignee ?? existing.assignee
    const updatedAt = new Date().toISOString()

    this.db
      .prepare(
        `UPDATE tasks
         SET title = ?, description = ?, status = ?, priority = ?, category = ?, assignee = ?, updated_at = ?
         WHERE id = ?`,
      )
      .run(
        updatedTitle,
        updatedDescription,
        updatedStatus,
        updatedPriority,
        updatedCategory,
        updatedAssignee,
        updatedAt,
        id,
      )

    return this.findById(id)
  }
}
