import { Router } from 'express'
import {
  validateCreateTaskInput,
  validateTaskFilterQuery,
  validateUpdateTaskPatch,
} from '../domain/Task.js'
import type { TaskRepository } from '../repositories/TaskRepository.js'

export function createTaskRouter(repository: TaskRepository): Router {
  const router = Router()

  router.get('/', (req, res) => {
    const filter = validateTaskFilterQuery(req.query as Record<string, unknown>)
    res.status(200).json({ data: repository.list(filter) })
  })

  router.get('/:id', (req, res) => {
    const task = repository.findById(req.params.id)
    if (!task) {
      res.status(404).json({
        error: { code: 'NOT_FOUND', message: 'Task not found.' },
      })
      return
    }
    res.status(200).json({ data: task })
  })

  router.post('/', (req, res) => {
    const input = validateCreateTaskInput(req.body)
    const created = repository.create(input)
    res
      .status(201)
      .location(`/api/tasks/${created.id}`)
      .json({ data: created })
  })

  router.patch('/:id', (req, res) => {
    const patch = validateUpdateTaskPatch(req.body)
    const updated = repository.update(req.params.id, patch)
    if (!updated) {
      res.status(404).json({
        error: { code: 'NOT_FOUND', message: 'Task not found.' },
      })
      return
    }
    res.status(200).json({ data: updated })
  })

  return router
}
