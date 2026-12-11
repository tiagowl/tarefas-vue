import type { Task } from '@/domain/task'

export interface TaskRepository {
  subscribe(uid: string, onChange: (tasks: Task[]) => void, onError: (error: unknown) => void): () => void
  create(uid: string, task: Task): Promise<void>
  update(uid: string, task: Task): Promise<void>
  remove(uid: string, taskId: string): Promise<void>
}
