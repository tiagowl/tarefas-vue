import type { Subtask, Task, TaskStatus } from './task'

/**
 * Derives the task status from its subtasks.
 * - no subtasks: todo (default per ADR-012, pending stakeholder confirmation)
 * - none completed: todo
 * - some completed: doing
 * - all completed (>=1): done
 */
export function deriveStatus(subtasks: Subtask[]): TaskStatus {
  if (!subtasks || subtasks.length === 0) return 'todo'
  const doneCount = subtasks.filter((s) => s.completed).length
  if (doneCount === 0) return 'todo'
  if (doneCount === subtasks.length) return 'done'
  return 'doing'
}

export function taskStatus(task: Pick<Task, 'subtasks'>): TaskStatus {
  return deriveStatus(task.subtasks ?? [])
}

export function taskProgress(task: Pick<Task, 'subtasks'>): { done: number; total: number; percent: number } {
  const total = task.subtasks?.length ?? 0
  const done = (task.subtasks ?? []).filter((s) => s.completed).length
  const percent = total === 0 ? 0 : Math.round((done / total) * 100)
  return { done, total, percent }
}
