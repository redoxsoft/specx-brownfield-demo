import { NotFoundError } from '../domain/errors.js'
import {
  validateCreateTaskInput,
  validateTaskFilterQuery,
  validateUpdateTaskPatch,
  type Task,
} from '../domain/Task.js'
import type { TaskRepository } from '../repositories/TaskRepository.js'

/** Business logic for tasks: validates input, applies rules, and calls the repository. */
export class TaskService {
  constructor(private readonly repository: TaskRepository) {}

  list(rawQuery: Record<string, unknown>): Task[] {
    return this.repository.list(validateTaskFilterQuery(rawQuery))
  }

  get(id: string): Task {
    const task = this.repository.findById(id)
    if (!task) {
      throw new NotFoundError('Task not found.')
    }
    return task
  }

  create(rawBody: unknown): Task {
    return this.repository.create(validateCreateTaskInput(rawBody))
  }

  update(id: string, rawBody: unknown): Task {
    const patch = validateUpdateTaskPatch(rawBody)
    const updated = this.repository.update(id, patch)
    if (!updated) {
      throw new NotFoundError('Task not found.')
    }
    return updated
  }
}
