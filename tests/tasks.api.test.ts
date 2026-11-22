import request from 'supertest'
import { describe, expect, it } from 'vitest'
import { createApp } from '../server/app.js'
import { openDatabase } from '../server/db/database.js'
import { TaskRepository } from '../server/repositories/TaskRepository.js'

function createTestApp(seed = true) {
  const db = openDatabase(':memory:', { seed })
  const repository = new TaskRepository(db)
  return createApp(repository)
}

describe('PulseBoard REST API (/api)', () => {
  it('GET /api/health returns 200 with { data } service metadata', async () => {
    const app = createTestApp(false)
    const response = await request(app).get('/api/health')

    expect(response.status).toBe(200)
    expect(response.body).toEqual({
      data: {
        service: 'pulseboard-api',
        storage: 'sqlite',
        status: 'ok',
        version: '1.0.0',
      },
    })
  })

  it('GET /api/tasks lists seeded tasks and supports query parameter filtering', async () => {
    const app = createTestApp(true)

    const allRes = await request(app).get('/api/tasks')
    expect(allRes.status).toBe(200)
    expect(allRes.body.data).toHaveLength(6)

    const filteredRes = await request(app).get('/api/tasks?status=done&category=Backend')
    expect(filteredRes.status).toBe(200)
    expect(filteredRes.body.data).toHaveLength(1)
    expect(filteredRes.body.data[0].taskKey).toBe('PLS-101')
  })

  it('GET /api/tasks/:id returns 200 when found and 404 envelope when missing', async () => {
    const app = createTestApp(true)

    const found = await request(app).get('/api/tasks/task-101')
    expect(found.status).toBe(200)
    expect(found.body.data.taskKey).toBe('PLS-101')

    const missing = await request(app).get('/api/tasks/non-existent')
    expect(missing.status).toBe(404)
    expect(missing.body).toEqual({
      error: { code: 'NOT_FOUND', message: 'Task not found.' },
    })
  })

  it('POST /api/tasks returns 201 Created, Location header, and { data } envelope', async () => {
    const app = createTestApp(false)

    const response = await request(app).post('/api/tasks').send({
      title: 'Add OpenTelemetry trace export',
      description: 'Export spans from API gateway',
      priority: 'high',
      category: 'Infra',
      assignee: 'Priya Patel',
    })

    expect(response.status).toBe(201)
    expect(response.headers.location).toMatch(/^\/api\/tasks\/.+/)
    expect(response.body.data).toMatchObject({
      taskKey: 'PLS-101',
      title: 'Add OpenTelemetry trace export',
      status: 'todo',
      priority: 'high',
      category: 'Infra',
      assignee: 'Priya Patel',
    })
  })

  it('POST /api/tasks returns 400 with { error: { code, message } } on invalid input', async () => {
    const app = createTestApp(false)

    const response = await request(app).post('/api/tasks').send({ title: '   ' })
    expect(response.status).toBe(400)
    expect(response.body).toEqual({
      error: { code: 'VALIDATION_ERROR', message: 'Task title is required.' },
    })
  })

  it('PATCH /api/tasks/:id updates partial resource fields and validates input', async () => {
    const app = createTestApp(true)

    const updated = await request(app)
      .patch('/api/tasks/task-105')
      .send({ status: 'in_progress', priority: 'medium' })

    expect(updated.status).toBe(200)
    expect(updated.body.data).toMatchObject({
      id: 'task-105',
      status: 'in_progress',
      priority: 'medium',
    })

    const badPatch = await request(app)
      .patch('/api/tasks/task-105')
      .send({ status: 'archived' })
    expect(badPatch.status).toBe(400)
    expect(badPatch.body.error.code).toBe('VALIDATION_ERROR')
  })
})
