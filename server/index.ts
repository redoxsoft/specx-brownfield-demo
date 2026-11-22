import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createApp } from './app.js'
import { openDatabase } from './db/database.js'
import { TaskRepository } from './repositories/TaskRepository.js'

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DB_PATH = process.env.PULSEBOARD_DB_PATH ?? path.join(ROOT_DIR, 'data', 'pulseboard.db')
const PORT = Number(process.env.PORT ?? 3188)

const db = openDatabase(DB_PATH, { seed: true })
const repository = new TaskRepository(db)
const app = createApp(repository)

app.listen(PORT, () => {
  console.log(`PulseBoard API (SQLite: ${DB_PATH}) listening on http://localhost:${PORT}`)
})
