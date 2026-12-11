export type TaskStatus = 'todo' | 'doing' | 'done'

export interface Subtask {
  id: string
  nome: string
  completed: boolean
  order: number
}

export interface Task {
  id: string
  nome: string
  descricao: string
  data: string
  subtasks: Subtask[]
  order: number
  createdAt: string
  updatedAt: string
}

export interface TaskInput {
  nome: string
  descricao: string
  data: string
  /** Nomes das subtarefas informados ao criar a tarefa. */
  subtasks?: string[]
}

export type SortDirection = 'desc' | 'asc'
export type ViewMode = 'list' | 'kanban'

export const STATUS_LABELS: Record<TaskStatus, string> = {
  todo: 'A fazer',
  doing: 'Fazendo',
  done: 'Feita'
}

export const STATUS_ORDER: TaskStatus[] = ['todo', 'doing', 'done']

export const PAGE_SIZE = 8
