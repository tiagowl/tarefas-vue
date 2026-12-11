<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import {
  Plus,
  Search,
  List,
  LayoutGrid,
  Circle,
  Clock3,
  CheckCircle2,
  RefreshCw,
  Inbox,
  SlidersHorizontal,
  X,
  LogOut
} from 'lucide-vue-next'
import { storeToRefs } from 'pinia'
import { useTasksStore } from '@/stores/tasks'
import { useAuthStore } from '@/stores/auth'
import type { Task, TaskInput, TaskStatus, ViewMode } from '@/domain/task'
import { PAGE_SIZE } from '@/domain/task'
import TaskCard from '@/components/TaskCard.vue'
import TaskCardSkeleton from '@/components/TaskCardSkeleton.vue'
import TaskFormModal from '@/components/TaskFormModal.vue'
import TaskDetailDrawer from '@/components/TaskDetailDrawer.vue'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import EmptyState from '@/components/EmptyState.vue'
import PaginationBar from '@/components/PaginationBar.vue'
import ThemeToggle from '@/components/ThemeToggle.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import ProgressBar from '@/components/ProgressBar.vue'
import { taskStatus, taskProgress } from '@/domain/deriveStatus'

const store = useTasksStore()
const auth = useAuthStore()
const router = useRouter()
const { session } = storeToRefs(auth)
const {
  loading,
  error,
  saving,
  searchQuery,
  statusFilter,
  sortDirection,
  paginatedTasks,
  filteredTasks,
  totalItems,
  totalPages,
  safeCurrentPage,
  counts,
  tasksByStatus,
  isUsingFirebase
} = storeToRefs(store)

const viewMode = ref<ViewMode>('list')
const showForm = ref(false)
const editingTask = ref<Task | null>(null)
const detailTaskId = ref<string | null>(null)
const taskToDelete = ref<Task | null>(null)
const localSearch = ref(searchQuery.value)

let searchTimer: number | undefined
watch(localSearch, (v) => {
  window.clearTimeout(searchTimer)
  searchTimer = window.setTimeout(() => {
    store.setSearch(v)
  }, 250)
})

watch(searchQuery, (v) => {
  if (v !== localSearch.value) localSearch.value = v
})

const detailTask = computed(() => (detailTaskId.value ? store.getTaskById(detailTaskId.value) : null))

const activeFilterChips = computed(() => {
  const chips: { key: string; label: string; onClear: () => void }[] = []
  if (searchQuery.value.trim()) {
    chips.push({ key: 'q', label: `Busca: "${searchQuery.value.trim()}"`, onClear: () => { localSearch.value = ''; store.setSearch('') } })
  }
  if (statusFilter.value !== 'all') {
    const labels: Record<TaskStatus, string> = { todo: 'A fazer', doing: 'Fazendo', done: 'Feita' }
    chips.push({ key: 'status', label: `Status: ${labels[statusFilter.value]}`, onClear: () => store.setStatusFilter('all') })
  }
  return chips
})

const hasActiveFilters = computed(() => activeFilterChips.value.length > 0 || sortDirection.value !== 'desc')

function openCreate() {
  editingTask.value = null
  showForm.value = true
}

async function logout() {
  await auth.logout()
  await router.push({ name: 'login' })
}
function openEdit(task: Task) {
  editingTask.value = task
  showForm.value = true
}
function openDetail(task: Task) {
  detailTaskId.value = task.id
}
function closeDetail() {
  detailTaskId.value = null
}
function askDelete(task: Task) {
  taskToDelete.value = task
}

async function handleSubmit(payload: TaskInput) {
  const result = editingTask.value
    ? await store.updateTask(editingTask.value.id, payload)
    : await store.createTask(payload)
  if (result.ok) {
    showForm.value = false
    editingTask.value = null
  }
}

async function confirmDelete() {
  if (!taskToDelete.value) return
  const id = taskToDelete.value.id
  await store.deleteTask(id)
  if (detailTaskId.value === id) detailTaskId.value = null
  taskToDelete.value = null
}

async function handleAddSubtask(payload: { taskId: string; nome: string }) {
  await store.addSubtask(payload.taskId, payload.nome)
}
async function handleToggleSubtask(payload: { taskId: string; subtaskId: string }) {
  await store.toggleSubtask(payload.taskId, payload.subtaskId)
}
async function handleUpdateSubtask(payload: { taskId: string; subtaskId: string; nome: string }) {
  await store.updateSubtask(payload.taskId, payload.subtaskId, payload.nome)
}
async function handleDeleteSubtask(payload: { taskId: string; subtaskId: string }) {
  await store.deleteSubtask(payload.taskId, payload.subtaskId)
}

const statusOptions: { value: 'all' | TaskStatus; label: string; count: () => number }[] = [
  { value: 'all', label: 'Todas', count: () => counts.value.all },
  { value: 'todo', label: 'A fazer', count: () => counts.value.todo },
  { value: 'doing', label: 'Fazendo', count: () => counts.value.doing },
  { value: 'done', label: 'Feitas', count: () => counts.value.done }
]

const columns: { key: TaskStatus; title: string; icon: any; tone: string; empty: string }[] = [
  { key: 'todo', title: 'A fazer', icon: Circle, tone: 'text-status-todo bg-status-todo-bg border-[var(--status-todo-border)]', empty: 'Nenhuma tarefa a fazer.' },
  { key: 'doing', title: 'Fazendo', icon: Clock3, tone: 'text-status-doing bg-status-doing-bg border-[var(--status-doing-border)]', empty: 'Nenhuma tarefa em andamento.' },
  { key: 'done', title: 'Feitas', icon: CheckCircle2, tone: 'text-status-done bg-status-done-bg border-[var(--status-done-border)]', empty: 'Nenhuma tarefa concluída.' }
]
</script>

<template>
  <div class="min-h-screen">
    <header class="sticky top-0 z-20 border-b border-border/80 bg-canvas/90 backdrop-blur">
      <div class="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div class="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div class="min-w-0">
            <div class="flex items-center gap-3">
              <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-brand-contrast shadow-sm">
                <CheckCircle2 class="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p class="text-sm font-medium text-brand">Tarefas Vue</p>
                <h1 class="text-2xl font-bold tracking-tight text-text-strong sm:text-3xl">Minhas tarefas</h1>
              </div>
            </div>
            <p class="mt-2 max-w-2xl text-sm text-text-muted">
              Organize seu dia com clareza. Acompanhe o progresso pelas subtarefas e visualize o fluxo no Kanban.
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-3">
            <span
              v-if="session?.email"
              class="max-w-[16rem] truncate text-sm text-text-muted"
              :title="session.email"
            >
              {{ session.email }}
            </span>
            <span
              class="hidden items-center rounded-full border px-2.5 py-1 text-xs font-medium sm:inline-flex"
              :class="isUsingFirebase ? 'border-[var(--success-border)] bg-[var(--success-surface)] text-[var(--success-text)]' : 'border-border bg-surface text-text-muted'"
              :title="isUsingFirebase ? 'Dados sincronizados no Firebase' : 'Modo local: configure o Firebase para persistência em nuvem'"
            >
              {{ isUsingFirebase ? 'Firebase conectado' : 'Modo local' }}
            </span>
            <ThemeToggle />
            <button class="btn-secondary" type="button" @click="logout">
              <LogOut class="h-4 w-4" aria-hidden="true" />
              Sair
            </button>
            <button class="btn-primary" @click="openCreate">
              <Plus class="h-4 w-4" aria-hidden="true" />
              Nova tarefa
            </button>
          </div>
        </div>

        <div class="mt-5 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          <div class="flex flex-1 flex-col gap-3 md:flex-row md:items-center">
            <div class="relative w-full md:max-w-md">
              <Search class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" aria-hidden="true" />
              <label for="search" class="sr-only">Buscar por nome</label>
              <input
                id="search"
                v-model="localSearch"
                class="input pl-9 pr-9"
                type="search"
                placeholder="Buscar por nome..."
                autocomplete="off"
              />
              <button
                v-if="localSearch"
                class="btn-icon absolute right-1 top-1/2 h-7 w-7 -translate-y-1/2"
                aria-label="Limpar busca"
                @click="localSearch = ''; store.setSearch('')"
              >
                <X class="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div class="flex flex-wrap items-center gap-2">
              <button
                v-for="opt in statusOptions"
                :key="opt.value"
                class="inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-medium transition-colors duration-fast"
                :class="statusFilter === opt.value ? 'border-brand/30 bg-brand-soft text-brand' : 'border-border bg-surface text-text-muted hover:bg-subtle hover:text-text-strong'"
                :aria-pressed="statusFilter === opt.value"
                @click="store.setStatusFilter(opt.value)"
              >
                <span>{{ opt.label }}</span>
                <span class="rounded-full bg-surface/80 px-1.5 py-0.5 text-[11px] tabular-nums" :class="statusFilter === opt.value ? 'text-brand' : 'text-text-muted'">
                  {{ opt.count() }}
                </span>
              </button>
            </div>
          </div>

          <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div class="flex items-center gap-2">
              <SlidersHorizontal class="h-4 w-4 text-text-muted" aria-hidden="true" />
              <label for="sort" class="text-sm text-text-muted">Ordenar</label>
              <select
                id="sort"
                class="input w-full py-2 sm:w-auto"
                :value="sortDirection"
                @change="store.setSortDirection(($event.target as HTMLSelectElement).value as any)"
              >
                <option value="desc">Data de salvamento (mais recente)</option>
                <option value="asc">Data de salvamento (mais antiga)</option>
              </select>
            </div>

            <div class="inline-flex rounded-lg border border-border bg-surface p-1 shadow-sm" role="group" aria-label="Modo de visualização">
              <button
                class="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors"
                :class="viewMode === 'list' ? 'bg-brand-soft text-brand' : 'text-text-muted hover:text-text-strong'"
                :aria-pressed="viewMode === 'list'"
                @click="viewMode = 'list'"
              >
                <List class="h-4 w-4" aria-hidden="true" />
                Lista
              </button>
              <button
                class="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors"
                :class="viewMode === 'kanban' ? 'bg-brand-soft text-brand' : 'text-text-muted hover:text-text-strong'"
                :aria-pressed="viewMode === 'kanban'"
                @click="viewMode = 'kanban'"
              >
                <LayoutGrid class="h-4 w-4" aria-hidden="true" />
                Kanban
              </button>
            </div>
          </div>
        </div>

        <div v-if="activeFilterChips.length > 0" class="mt-4 flex flex-wrap items-center gap-2">
          <span class="text-xs font-medium uppercase tracking-wide text-text-muted">Filtros ativos:</span>
          <button
            v-for="chip in activeFilterChips"
            :key="chip.key"
            class="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1 text-xs text-text hover:bg-subtle"
            @click="chip.onClear()"
            :aria-label="`Remover filtro ${chip.label}`"
          >
            <span>{{ chip.label }}</span>
            <X class="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button class="text-xs font-medium text-brand hover:text-brand-hover" @click="localSearch = ''; store.clearFilters()">
            Limpar tudo
          </button>
        </div>
      </div>
    </header>

    <main class="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <!-- Error state -->
      <div v-if="error && !loading" class="card border-[var(--danger-border)] bg-[var(--danger-surface)] p-6">
        <div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 class="text-base font-semibold text-[var(--danger-text)]">Não foi possível carregar as tarefas</h2>
            <p class="mt-1 text-sm text-[var(--danger-text)]">{{ error }}</p>
          </div>
          <button class="btn-secondary border-[var(--danger-border)] bg-surface text-danger hover:bg-danger-soft" @click="store.init(true)">
            <RefreshCw class="h-4 w-4" aria-hidden="true" />
            Tentar novamente
          </button>
        </div>
      </div>

      <!-- Loading -->
      <div v-else-if="loading" class="space-y-4" aria-busy="true" aria-live="polite">
        <div class="flex items-center justify-between">
          <div class="h-5 w-40 animate-pulse rounded bg-skeleton"></div>
          <div class="h-5 w-24 animate-pulse rounded bg-skeleton"></div>
        </div>
        <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <TaskCardSkeleton v-for="n in 6" :key="n" />
        </div>
      </div>

      <!-- Content -->
      <template v-else>
        <!-- Empty: no tasks at all -->
        <EmptyState
          v-if="counts.all === 0"
          :icon="Inbox"
          title="Você ainda não tem tarefas"
          description="Comece criando sua primeira tarefa. Depois, adicione subtarefas para acompanhar o progresso automaticamente."
          action-label="Criar primeira tarefa"
          @action="openCreate"
        />

        <!-- Empty: filters returned nothing -->
        <EmptyState
          v-else-if="filteredTasks.length === 0"
          :icon="Search"
          title="Nenhuma tarefa encontrada"
          description="Tente ajustar a busca ou os filtros para ver mais resultados."
          action-label="Limpar filtros"
          @action="localSearch = ''; store.clearFilters()"
        />

        <!-- List view -->
        <section v-else-if="viewMode === 'list'" aria-label="Lista de tarefas">
          <div class="mb-4 flex items-center justify-between gap-3">
            <p class="text-sm text-text-muted">
              <span class="font-medium tabular-nums text-text-strong">{{ totalItems }}</span>
              {{ totalItems === 1 ? 'tarefa encontrada' : 'tarefas encontradas' }}
            </p>
          </div>

          <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            <TaskCard
              v-for="task in paginatedTasks"
              :key="task.id"
              :task="task"
              @open="openDetail"
              @edit="openEdit"
              @delete="askDelete"
            />
          </div>

          <div class="mt-6">
            <PaginationBar
              :current-page="safeCurrentPage"
              :total-pages="totalPages"
              :total-items="totalItems"
              :page-size="PAGE_SIZE"
              @update:page="store.setPage"
            />
          </div>
        </section>

        <!-- Kanban view -->
        <section v-else aria-label="Quadro Kanban" class="overflow-x-auto pb-2">
          <div class="grid min-w-[980px] grid-cols-3 gap-4 xl:gap-6">
            <div v-for="col in columns" :key="col.key" class="flex min-h-[420px] flex-col rounded-2xl border border-border bg-subtle/70">
              <div class="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
                <div class="flex items-center gap-2">
                  <span class="inline-flex h-8 w-8 items-center justify-center rounded-lg border" :class="col.tone">
                    <component :is="col.icon" class="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h2 class="text-sm font-semibold text-text-strong">{{ col.title }}</h2>
                </div>
                <span class="rounded-full bg-surface px-2 py-0.5 text-xs font-medium tabular-nums text-text-muted border border-border">
                  {{ tasksByStatus[col.key].length }}
                </span>
              </div>

              <div class="flex flex-1 flex-col gap-3 p-3">
                <template v-if="tasksByStatus[col.key].length > 0">
                  <article
                    v-for="task in tasksByStatus[col.key]"
                    :key="task.id"
                    class="rounded-xl border border-border bg-surface p-3 shadow-sm transition-shadow hover:shadow-card"
                  >
                    <button class="w-full text-left" @click="openDetail(task)" :aria-label="`Abrir detalhes da tarefa ${task.nome}`">
                      <div class="flex items-start justify-between gap-2">
                        <h3 class="line-clamp-2 text-sm font-semibold text-text-strong" :class="col.key === 'done' ? 'line-through decoration-[var(--strike)]' : ''">
                          {{ task.nome }}
                        </h3>
                      </div>
                      <p class="mt-1.5 line-clamp-2 text-xs leading-5 text-text-muted">{{ task.descricao || 'Sem descrição.' }}</p>
                    </button>
                    <div class="mt-3">
                      <ProgressBar :done="taskProgress(task).done" :total="taskProgress(task).total" :status="col.key" :show-label="true" />
                    </div>
                    <div class="mt-3 flex items-center justify-between gap-2 border-t border-border pt-2.5">
                      <span class="text-[11px] tabular-nums text-text-muted">{{ taskProgress(task).total === 0 ? 'Sem subtarefas' : `${taskProgress(task).percent}%` }}</span>
                      <div class="flex items-center gap-1">
                        <StatusBadge :status="col.key" size="sm" />
                        <button class="btn-icon h-8 w-8 hover:bg-danger-soft hover:text-danger" :aria-label="`Excluir ${task.nome}`" @click="askDelete(task)">
                          <X class="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                </template>

                <div v-else class="flex flex-1 items-center justify-center rounded-xl border border-dashed border-border bg-surface/60 px-4 py-10 text-center">
                  <p class="text-sm text-text-muted">{{ col.empty }}</p>
                </div>
              </div>
            </div>
          </div>
          <p class="mt-3 text-xs text-text-muted xl:hidden">Dica: deslize horizontalmente para ver todas as colunas.</p>
        </section>
      </template>
    </main>

    <footer class="border-t border-border py-6">
      <div class="mx-auto flex max-w-7xl flex-col gap-2 px-4 text-xs text-text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>Tarefas Vue — gerenciamento pessoal de tarefas com subtarefas e Kanban.</p>
        <p>
          <span class="tabular-nums">{{ counts.all }}</span> tarefas
          <span class="mx-1.5 text-border-strong">•</span>
          {{ session?.email || 'Sem sessão' }}
          <span class="mx-1.5 text-border-strong">•</span>
          {{ isUsingFirebase ? 'Persistência: Firebase Firestore' : 'Persistência: local (navegador)' }}
        </p>
      </div>
    </footer>

    <TaskFormModal
      :open="showForm"
      :task="editingTask"
      :busy="saving"
      @close="showForm = false; editingTask = null"
      @submit="handleSubmit"
    />

    <TaskDetailDrawer
      :open="!!detailTask"
      :task="detailTask"
      @close="closeDetail"
      @edit-task="(t) => { closeDetail(); openEdit(t) }"
      @delete-task="(t) => { closeDetail(); askDelete(t) }"
      @add-subtask="handleAddSubtask"
      @toggle-subtask="handleToggleSubtask"
      @update-subtask="handleUpdateSubtask"
      @delete-subtask="handleDeleteSubtask"
    />

    <ConfirmDialog
      :open="!!taskToDelete"
      title="Excluir tarefa"
      :message="taskToDelete ? `Tem certeza que deseja excluir &quot;${taskToDelete.nome}&quot;? As subtarefas também serão removidas. Essa ação não pode ser desfeita.` : ''"
      confirm-label="Excluir tarefa"
      cancel-label="Cancelar"
      :danger="true"
      :busy="saving"
      @cancel="taskToDelete = null"
      @confirm="confirmDelete"
    />
  </div>
</template>
