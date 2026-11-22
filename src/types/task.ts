export type TaskStatus = 'todo' | 'in_progress' | 'done'
export type TaskPriority = 'low' | 'medium' | 'high'
export type TaskCategory = 'Backend' | 'Frontend' | 'Infra' | 'UX'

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

export interface CreateTaskPayload {
  title: string
  description?: string
  priority: TaskPriority
  category: TaskCategory
  assignee: string
}

export interface UpdateTaskPayload {
  title?: string
  description?: string
  status?: TaskStatus
  priority?: TaskPriority
  category?: TaskCategory
  assignee?: string
}

export interface TaskQueryParams {
  status?: TaskStatus
  category?: TaskCategory
  q?: string
}

export interface HealthInfo {
  service: string
  storage: string
  status: string
  version: string
}

export interface ApiSuccessEnvelope<T> {
  data: T
}

export interface ApiErrorEnvelope {
  error: {
    code: string
    message: string
  }
}

export interface TeamMember {
  name: string
  role: string
  initials: string
  avatarColor: string
}

export const TEAM_MEMBERS: ReadonlyArray<TeamMember> = [
  {
    name: 'Maya Chen',
    role: 'Staff Backend',
    initials: 'MC',
    avatarColor: 'bg-indigo-600 text-white',
  },
  {
    name: 'Alex Rivera',
    role: 'Product Engineer',
    initials: 'AR',
    avatarColor: 'bg-sky-600 text-white',
  },
  {
    name: 'Priya Patel',
    role: 'Platform / SRE',
    initials: 'PP',
    avatarColor: 'bg-emerald-600 text-white',
  },
  {
    name: 'Jordan Kim',
    role: 'Design Systems',
    initials: 'JK',
    avatarColor: 'bg-amber-600 text-white',
  },
]

export const TASK_CATEGORIES: ReadonlyArray<TaskCategory> = [
  'Backend',
  'Frontend',
  'Infra',
  'UX',
]

export const STATUS_LABELS: Record<TaskStatus, string> = {
  todo: 'To Do',
  in_progress: 'In Progress',
  done: 'Done',
}

export const PRIORITY_LABELS: Record<TaskPriority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
}

export function getMemberAvatar(name: string): { initials: string; avatarColor: string } {
  const found = TEAM_MEMBERS.find((member) => member.name === name)
  if (found) {
    return { initials: found.initials, avatarColor: found.avatarColor }
  }
  const initials = name
    .split(/\s+/)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .slice(0, 2)
    .join('')
  return { initials: initials || 'TM', avatarColor: 'bg-slate-600 text-white' }
}
