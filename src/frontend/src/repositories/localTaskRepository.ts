import type { Task } from '@/domain/task'
import type { TaskRepository } from './taskRepository'

const STORAGE_KEY = 'tarefas-vue:tasks'

function load(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as Task[]) : []
  } catch {
    return []
  }
}

function save(tasks: Task[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

type Listener = (tasks: Task[]) => void
const listeners = new Set<Listener>()

function notify() {
  const tasks = load().sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''))
  listeners.forEach((l) => l(tasks))
}

/**
 * Local fallback repository used when Firebase config is missing.
 * Keeps the app functional for local development/demo and preserves the same interface.
 */
export const localTaskRepository: TaskRepository = {
  subscribe(_uid, onChange, _onError) {
    const handler: Listener = (tasks) => onChange(tasks)
    listeners.add(handler)
    // emit initial
    handler(load().sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || '')))
    return () => listeners.delete(handler)
  },

  async create(_uid, task) {
    const tasks = load()
    tasks.push(task)
    save(tasks)
    notify()
  },

  async update(_uid, task) {
    const tasks = load()
    const idx = tasks.findIndex((t) => t.id === task.id)
    if (idx >= 0) tasks[idx] = task
    else tasks.push(task)
    save(tasks)
    notify()
  },

  async remove(_uid, taskId) {
    const tasks = load().filter((t) => t.id !== taskId)
    save(tasks)
    notify()
  }
}
