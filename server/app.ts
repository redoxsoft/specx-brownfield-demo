import express, { type Express, type NextFunction, type Request, type Response } from 'express'
import { createTaskController } from './controllers/taskController.js'
import { openDatabase } from './db/database.js'
import { DomainValidationError, NotFoundError } from './domain/errors.js'
import { TaskRepository } from './repositories/TaskRepository.js'
import { TaskService } from './services/TaskService.js'

export function createApp(
  repository: TaskRepository = new TaskRepository(openDatabase(':memory:')),
): Express {
  const app = express()
  app.use(express.json())

  app.get('/api/health', (_req, res) => {
    res.status(200).json({
      data: {
        service: 'pulseboard-api',
        storage: 'sqlite',
        status: 'ok',
        version: '1.0.0',
      },
    })
  })

  // Controller -> Service -> Repository
  app.use('/api/tasks', createTaskController(new TaskService(repository)))

  app.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
    if (error instanceof DomainValidationError) {
      res.status(400).json({
        error: { code: error.code, message: error.message },
      })
      return
    }
    if (error instanceof NotFoundError) {
      res.status(404).json({
        error: { code: error.code, message: error.message },
      })
      return
    }
    res.status(500).json({
      error: {
        code: 'INTERNAL_ERROR',
        message: 'An unexpected server error occurred.',
      },
    })
  })

  return app
}
