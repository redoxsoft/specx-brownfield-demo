import { mkdirSync } from 'node:fs'
import path from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import type { Task } from '../domain/Task.js'

export const SEEDED_TASKS: ReadonlyArray<Task> = [
  {
    id: 'task-101',
    taskKey: 'PLS-101',
    title: 'Migrate webhook signature verification to HMAC-SHA256',
    description: 'Rotate legacy webhook tokens and enforce constant-time comparison across ingress workers.',
    status: 'done',
    priority: 'high',
    category: 'Backend',
    assignee: 'Maya Chen',
    createdAt: '2026-11-18T09:15:00.000Z',
    updatedAt: '2026-11-19T16:40:00.000Z',
  },
  {
    id: 'task-102',
    taskKey: 'PLS-102',
    title: 'Add latency percentile chart to service health drawer',
    description: 'Display p50, p95, and p99 response curves for the last 24 hours in workspace telemetry.',
    status: 'in_progress',
    priority: 'high',
    category: 'Frontend',
    assignee: 'Alex Rivera',
    createdAt: '2026-11-19T11:00:00.000Z',
    updatedAt: '2026-11-21T14:20:00.000Z',
  },
  {
    id: 'task-103',
    taskKey: 'PLS-103',
    title: 'Provision read-replica failover alerts in Terraform',
    description: 'Trigger PagerDuty warning when replica replication lag exceeds 15 seconds.',
    status: 'in_progress',
    priority: 'medium',
    category: 'Infra',
    assignee: 'Priya Patel',
    createdAt: '2026-11-20T08:30:00.000Z',
    updatedAt: '2026-11-21T10:05:00.000Z',
  },
  {
    id: 'task-104',
    taskKey: 'PLS-104',
    title: 'Refine empty-state illustrations and keyboard focus rings',
    description: 'Align focus contrast ratios across filter tabs and modal action buttons with WCAG AA.',
    status: 'done',
    priority: 'low',
    category: 'UX',
    assignee: 'Jordan Kim',
    createdAt: '2026-11-20T13:45:00.000Z',
    updatedAt: '2026-11-21T17:10:00.000Z',
  },
  {
    id: 'task-105',
    taskKey: 'PLS-105',
    title: 'Implement cursor pagination on audit event export endpoint',
    description: 'Prevent large workspace exports from timing out on multi-month compliance queries.',
    status: 'todo',
    priority: 'high',
    category: 'Backend',
    assignee: 'Maya Chen',
    createdAt: '2026-11-21T15:20:00.000Z',
    updatedAt: '2026-11-21T15:20:00.000Z',
  },
  {
    id: 'task-106',
    taskKey: 'PLS-106',
    title: 'Streamline SSO workspace invite onboarding copy',
    description: 'Clarify organization domain matching step on the first-run welcome card.',
    status: 'todo',
    priority: 'medium',
    category: 'Frontend',
    assignee: 'Jordan Kim',
    createdAt: '2026-11-22T08:00:00.000Z',
    updatedAt: '2026-11-22T08:00:00.000Z',
  },
]

export interface OpenDatabaseOptions {
  seed?: boolean
}

export function openDatabase(
  dbPath = ':memory:',
  options: OpenDatabaseOptions = { seed: true },
): DatabaseSync {
  if (dbPath !== ':memory:') {
    mkdirSync(path.dirname(dbPath), { recursive: true })
  }

  const db = new DatabaseSync(dbPath)
  db.exec('PRAGMA journal_mode = WAL;')
  db.exec('PRAGMA foreign_keys = ON;')

  db.exec(`
    CREATE TABLE IF NOT EXISTS tasks (
      id TEXT PRIMARY KEY,
      seq INTEGER NOT NULL,
      task_key TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL CHECK (status IN ('todo', 'in_progress', 'done')),
      priority TEXT NOT NULL CHECK (priority IN ('low', 'medium', 'high')),
      category TEXT NOT NULL CHECK (category IN ('Backend', 'Frontend', 'Infra', 'UX')),
      assignee TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
  `)

  if (options.seed !== false) {
    const row = db.prepare('SELECT COUNT(*) AS count FROM tasks').get() as {
      count: number
    }
    if (row.count === 0) {
      const insert = db.prepare(`
        INSERT INTO tasks (
          id, seq, task_key, title, description, status, priority, category, assignee, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `)
      SEEDED_TASKS.forEach((task, index) => {
        insert.run(
          task.id,
          101 + index,
          task.taskKey,
          task.title,
          task.description,
          task.status,
          task.priority,
          task.category,
          task.assignee,
          task.createdAt,
          task.updatedAt,
        )
      })
    }
  }

  return db
}
