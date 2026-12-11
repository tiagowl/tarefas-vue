import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { SortDirection, Subtask, Task, TaskInput, TaskStatus } from '@/domain/task'
import { PAGE_SIZE } from '@/domain/task'
import { taskStatus } from '@/domain/deriveStatus'
import { normalizeText, nowIso, sortByCreatedAt, uid } from '@/domain/taskUtils'
import { validateSubtaskName, validateTaskInput } from '@/domain/validators'
import type { TaskRepository } from '@/repositories/taskRepository'
import { firestoreTaskRepository } from '@/repositories/firestoreTaskRepository'
import { localTaskRepository } from '@/repositories/localTaskRepository'
import { hasFirebaseConfig } from '@/lib/firebase'
import { claimLegacyTasks } from '@/repositories/firestoreTaskRepository'
import { useAuthStore } from './auth'
import { useUiStore } from './ui'

export const useTasksStore = defineStore('tasks', () => {
  const ui = useUiStore()

  const tasks = ref<Task[]>([])
  const loading = ref(true)
  const ready = ref(false)
  const error = ref<string | null>(null)
  const saving = ref(false)
  const uidRef = ref<string>('')

  // filters
  const searchQuery = ref('')
  const statusFilter = ref<'all' | TaskStatus>('all')
  const sortDirection = ref<SortDirection>('desc')
  const currentPage = ref(1)

  let unsubscribe: (() => void) | null = null
  let repo: TaskRepository = localTaskRepository
  let usingFirebase = false

  const isUsingFirebase = computed(() => usingFirebase)

  const tasksWithStatus = computed(() =>
    tasks.value.map((t) => ({ ...t, status: taskStatus(t) as TaskStatus }))
  )

  const filteredTasks = computed(() => {
    const q = normalizeText(searchQuery.value)
    let list = tasksWithStatus.value.filter((t) => {
      const matchesQuery = !q || normalizeText(t.nome).includes(q)
      const matchesStatus = statusFilter.value === 'all' || t.status === statusFilter.value
      return matchesQuery && matchesStatus
    })
    list = sortByCreatedAt(list, sortDirection.value) as typeof list
    return list
  })

  const totalItems = computed(() => filteredTasks.value.length)
  const totalPages = computed(() => Math.max(1, Math.ceil(totalItems.value / PAGE_SIZE)))
  const safeCurrentPage = computed(() => Math.min(Math.max(1, currentPage.value), totalPages.value))

  const paginatedTasks = computed(() => {
    const start = (safeCurrentPage.value - 1) * PAGE_SIZE
    return filteredTasks.value.slice(start, start + PAGE_SIZE)
  })

  const counts = computed(() => {
    const all = tasksWithStatus.value
    return {
      all: all.length,
      todo: all.filter((t) => t.status === 'todo').length,
      doing: all.filter((t) => t.status === 'doing').length,
      done: all.filter((t) => t.status === 'done').length
    }
  })

  const tasksByStatus = computed(() => {
    const base = filteredTasks.value
    return {
      todo: base.filter((t) => t.status === 'todo'),
      doing: base.filter((t) => t.status === 'doing'),
      done: base.filter((t) => t.status === 'done')
    } as Record<TaskStatus, typeof base>
  })

  function setSearch(value: string) {
    searchQuery.value = value
    currentPage.value = 1
  }
  function setStatusFilter(value: 'all' | TaskStatus) {
    statusFilter.value = value
    currentPage.value = 1
  }
  function setSortDirection(value: SortDirection) {
    sortDirection.value = value
    currentPage.value = 1
  }
  function setPage(page: number) {
    const p = Math.min(Math.max(1, page), totalPages.value)
    currentPage.value = p
  }
  function clearFilters() {
    searchQuery.value = ''
    statusFilter.value = 'all'
    sortDirection.value = 'desc'
    currentPage.value = 1
  }

  function getTaskById(id: string) {
    return tasks.value.find((t) => t.id === id) ?? null
  }

  async function init(force = false) {
    const auth = useAuthStore()
    const authUid = auth.session?.uid ?? ''
    if (!authUid) {
      teardown()
      return
    }
    if (!force && ready.value && unsubscribe && uidRef.value === authUid) return
    loading.value = true
    error.value = null
    try {
      usingFirebase = hasFirebaseConfig()
      uidRef.value = authUid
      if (usingFirebase) {
        repo = firestoreTaskRepository
        try {
          await claimLegacyTasks(authUid)
        } catch (migrateErr) {
          console.warn('Não foi possível vincular tarefas antigas à conta.', migrateErr)
        }
      } else {
        repo = localTaskRepository
      }

      unsubscribe?.()
      unsubscribe = repo.subscribe(
        uidRef.value,
        (next) => {
          tasks.value = next
          loading.value = false
          ready.value = true
          error.value = null
          // keep page in range
          if (currentPage.value > Math.max(1, Math.ceil(filteredTasks.value.length / PAGE_SIZE))) {
            currentPage.value = Math.max(1, Math.ceil(filteredTasks.value.length / PAGE_SIZE))
          }
        },
        (err) => {
          console.error(err)
          loading.value = false
          ready.value = true
          error.value = 'Não foi possível carregar as tarefas. Verifique a conexão ou a configuração do Firebase.'
        }
      )
    } catch (err) {
      console.error(err)
      loading.value = false
      ready.value = true
      error.value = usingFirebase
        ? 'Falha ao conectar ao Firebase. Confira o .env e as regras do projeto.'
        : 'Falha ao inicializar o armazenamento local.'
    }
  }

  function teardown() {
    unsubscribe?.()
    unsubscribe = null
    tasks.value = []
    ready.value = false
    loading.value = false
    error.value = null
    uidRef.value = ''
  }

  async function createTask(input: TaskInput) {
    const errors = validateTaskInput(input)
    if (Object.keys(errors).length > 0) {
      return { ok: false as const, errors }
    }
    const subtaskNames = (input.subtasks ?? []).map((nome) => nome.trim()).filter(Boolean)
    for (const nome of subtaskNames) {
      const subtaskError = validateSubtaskName(nome)
      if (subtaskError) {
        return { ok: false as const, errors: { nome: subtaskError } }
      }
    }
    saving.value = true
    const now = nowIso()
    const task: Task = {
      id: uid(),
      nome: input.nome.trim(),
      descricao: input.descricao.trim(),
      data: input.data,
      subtasks: subtaskNames.map((nome, index) => ({
        id: uid(),
        nome,
        completed: false,
        order: index
      })),
      order: Date.now(),
      createdAt: now,
      updatedAt: now
    }
    try {
      await repo.create(uidRef.value, task)
      ui.notifySuccess('Tarefa criada com sucesso.')
      return { ok: true as const, task }
    } catch (err) {
      console.error(err)
      ui.notifyError('Não foi possível criar a tarefa. Tente novamente.')
      return { ok: false as const, errors: {} as Record<string, string> }
    } finally {
      saving.value = false
    }
  }

  async function updateTask(taskId: string, input: TaskInput) {
    const errors = validateTaskInput(input)
    if (Object.keys(errors).length > 0) {
      return { ok: false as const, errors }
    }
    const existing = getTaskById(taskId)
    if (!existing) {
      ui.notifyError('Tarefa não encontrada.')
      return { ok: false as const, errors: {} as Record<string, string> }
    }
    saving.value = true
    const updated: Task = {
      ...existing,
      nome: input.nome.trim(),
      descricao: input.descricao.trim(),
      data: input.data,
      updatedAt: nowIso()
    }
    try {
      await repo.update(uidRef.value, updated)
      ui.notifySuccess('Tarefa atualizada.')
      return { ok: true as const, task: updated }
    } catch (err) {
      console.error(err)
      ui.notifyError('Não foi possível atualizar a tarefa.')
      return { ok: false as const, errors: {} as Record<string, string> }
    } finally {
      saving.value = false
    }
  }

  async function deleteTask(taskId: string) {
    const existing = getTaskById(taskId)
    if (!existing) return
    saving.value = true
    try {
      await repo.remove(uidRef.value, taskId)
      ui.notifySuccess('Tarefa excluída.')
    } catch (err) {
      console.error(err)
      ui.notifyError('Não foi possível excluir a tarefa.')
      throw err
    } finally {
      saving.value = false
    }
  }

  async function addSubtask(taskId: string, nome: string) {
    const validation = validateSubtaskName(nome)
    if (validation) return { ok: false as const, error: validation }
    const existing = getTaskById(taskId)
    if (!existing) return { ok: false as const, error: 'Tarefa não encontrada.' }
    const subtask: Subtask = {
      id: uid(),
      nome: nome.trim(),
      completed: false,
      order: existing.subtasks.length
    }
    const updated: Task = {
      ...existing,
      subtasks: [...existing.subtasks, subtask],
      updatedAt: nowIso()
    }
    try {
      await repo.update(uidRef.value, updated)
      return { ok: true as const }
    } catch (err) {
      console.error(err)
      ui.notifyError('Não foi possível adicionar a subtarefa.')
      return { ok: false as const, error: 'Erro ao salvar.' }
    }
  }

  async function toggleSubtask(taskId: string, subtaskId: string) {
    const existing = getTaskById(taskId)
    if (!existing) return
    const updated: Task = {
      ...existing,
      subtasks: existing.subtasks.map((s) => (s.id === subtaskId ? { ...s, completed: !s.completed } : s)),
      updatedAt: nowIso()
    }
    // optimistic local update for responsiveness
    tasks.value = tasks.value.map((t) => (t.id === taskId ? updated : t))
    try {
      await repo.update(uidRef.value, updated)
    } catch (err) {
      console.error(err)
      ui.notifyError('Não foi possível atualizar a subtarefa.')
      // snapshot/subscription will reconcile; force reload if local
      if (!usingFirebase) await init()
    }
  }

  async function updateSubtask(taskId: string, subtaskId: string, nome: string) {
    const validation = validateSubtaskName(nome)
    if (validation) return { ok: false as const, error: validation }
    const existing = getTaskById(taskId)
    if (!existing) return { ok: false as const, error: 'Tarefa não encontrada.' }
    const updated: Task = {
      ...existing,
      subtasks: existing.subtasks.map((s) => (s.id === subtaskId ? { ...s, nome: nome.trim() } : s)),
      updatedAt: nowIso()
    }
    try {
      await repo.update(uidRef.value, updated)
      return { ok: true as const }
    } catch (err) {
      console.error(err)
      ui.notifyError('Não foi possível editar a subtarefa.')
      return { ok: false as const, error: 'Erro ao salvar.' }
    }
  }

  async function deleteSubtask(taskId: string, subtaskId: string) {
    const existing = getTaskById(taskId)
    if (!existing) return
    const updated: Task = {
      ...existing,
      subtasks: existing.subtasks.filter((s) => s.id !== subtaskId).map((s, i) => ({ ...s, order: i })),
      updatedAt: nowIso()
    }
    try {
      await repo.update(uidRef.value, updated)
    } catch (err) {
      console.error(err)
      ui.notifyError('Não foi possível excluir a subtarefa.')
    }
  }

  return {
    tasks,
    loading,
    ready,
    error,
    saving,
    searchQuery,
    statusFilter,
    sortDirection,
    currentPage,
    isUsingFirebase,
    filteredTasks,
    paginatedTasks,
    totalItems,
    totalPages,
    safeCurrentPage,
    counts,
    tasksByStatus,
    setSearch,
    setStatusFilter,
    setSortDirection,
    setPage,
    clearFilters,
    getTaskById,
    init,
    teardown,
    createTask,
    updateTask,
    deleteTask,
    addSubtask,
    toggleSubtask,
    updateSubtask,
    deleteSubtask
  }
})
