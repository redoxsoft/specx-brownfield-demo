import { Router } from 'express'
import type { TaskService } from '../services/TaskService.js'

/** HTTP only: read the request, call the service, send the response. */
export function createTaskController(service: TaskService): Router {
  const router = Router()

  router.get('/', (req, res) => {
    res.status(200).json({ data: service.list(req.query as Record<string, unknown>) })
  })

  router.get('/:id', (req, res) => {
    res.status(200).json({ data: service.get(req.params.id) })
  })

  router.post('/', (req, res) => {
    const created = service.create(req.body)
    res.status(201).location(`/api/tasks/${created.id}`).json({ data: created })
  })

  router.patch('/:id', (req, res) => {
    res.status(200).json({ data: service.update(req.params.id, req.body) })
  })

  return router
}
