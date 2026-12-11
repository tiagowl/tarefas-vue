<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { X, Calendar, Plus, Pencil, Trash2, Check, XCircle } from 'lucide-vue-next'
import type { Task } from '@/domain/task'
import { taskStatus, taskProgress } from '@/domain/deriveStatus'
import { formatDateBR, formatDateTimeBR } from '@/domain/taskUtils'
import { validateSubtaskName } from '@/domain/validators'
import StatusBadge from './StatusBadge.vue'
import ProgressBar from './ProgressBar.vue'

const props = defineProps<{
  open: boolean
  task: Task | null
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'edit-task', task: Task): void
  (e: 'delete-task', task: Task): void
  (e: 'add-subtask', payload: { taskId: string; nome: string }): void
  (e: 'toggle-subtask', payload: { taskId: string; subtaskId: string }): void
  (e: 'update-subtask', payload: { taskId: string; subtaskId: string; nome: string }): void
  (e: 'delete-subtask', payload: { taskId: string; subtaskId: string }): void
}>()

const newSubtask = ref('')
const newSubtaskError = ref<string | null>(null)
const editingId = ref<string | null>(null)
const editingName = ref('')
const editingError = ref<string | null>(null)

watch(
  () => props.task?.id,
  () => {
    newSubtask.value = ''
    newSubtaskError.value = null
    editingId.value = null
    editingName.value = ''
    editingError.value = null
  }
)

const status = computed(() => (props.task ? taskStatus(props.task) : 'todo'))
const progress = computed(() => (props.task ? taskProgress(props.task) : { done: 0, total: 0, percent: 0 }))

function submitNew() {
  if (!props.task) return
  const err = validateSubtaskName(newSubtask.value)
  if (err) {
    newSubtaskError.value = err
    return
  }
  emit('add-subtask', { taskId: props.task.id, nome: newSubtask.value.trim() })
  newSubtask.value = ''
  newSubtaskError.value = null
}

function startEdit(id: string, nome: string) {
  editingId.value = id
  editingName.value = nome
  editingError.value = null
}

function cancelEdit() {
  editingId.value = null
  editingName.value = ''
  editingError.value = null
}

function saveEdit(subtaskId: string) {
  if (!props.task) return
  const err = validateSubtaskName(editingName.value)
  if (err) {
    editingError.value = err
    return
  }
  emit('update-subtask', { taskId: props.task.id, subtaskId, nome: editingName.value.trim() })
  cancelEdit()
}
</script>

<template>
  <Teleport to="body">
    <div v-if="open && task" class="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" :aria-label="`Detalhes da tarefa ${task.nome}`">
      <button class="absolute inset-0 bg-[var(--overlay)]" aria-label="Fechar painel" @click="$emit('close')" />
      <aside class="relative z-10 flex h-full w-full max-w-xl flex-col border-l border-border bg-surface shadow-overlay">
        <div class="flex items-start justify-between gap-4 border-b border-border px-5 py-4 sm:px-6">
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-2">
              <h2 class="truncate text-lg font-semibold text-text-strong">{{ task.nome }}</h2>
              <StatusBadge :status="status" />
            </div>
            <div class="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-text-muted">
              <span class="inline-flex items-center gap-1.5">
                <Calendar class="h-3.5 w-3.5" aria-hidden="true" />
                {{ formatDateBR(task.data) }}
              </span>
              <span v-if="task.updatedAt">Atualizada em {{ formatDateTimeBR(task.updatedAt) }}</span>
            </div>
          </div>
          <button class="btn-icon -mr-2 -mt-1" aria-label="Fechar" @click="$emit('close')">
            <X class="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div class="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          <section>
            <h3 class="text-sm font-semibold text-text-strong">Descrição</h3>
            <p class="mt-2 whitespace-pre-line text-sm leading-6 text-text-muted">
              {{ task.descricao || 'Sem descrição.' }}
            </p>
          </section>

          <section class="mt-6">
            <div class="flex items-center justify-between gap-3">
              <h3 class="text-sm font-semibold text-text-strong">Subtarefas</h3>
              <span class="text-xs tabular-nums text-text-muted">{{ progress.done }}/{{ progress.total }}</span>
            </div>
            <div class="mt-3">
              <ProgressBar :done="progress.done" :total="progress.total" :status="status" :show-label="false" />
            </div>

            <div class="mt-4 space-y-2">
              <div
                v-for="sub in task.subtasks"
                :key="sub.id"
                class="group flex items-start gap-3 rounded-lg border border-border bg-surface px-3 py-2.5"
              >
                <input
                  :id="`sub-${sub.id}`"
                  type="checkbox"
                  class="mt-1 h-4 w-4 rounded border-border-strong bg-surface text-brand focus:ring-brand/30"
                  :checked="sub.completed"
                  @change="$emit('toggle-subtask', { taskId: task.id, subtaskId: sub.id })"
                />

                <div class="min-w-0 flex-1">
                  <template v-if="editingId === sub.id">
                    <label :for="`edit-${sub.id}`" class="sr-only">Editar subtarefa</label>
                    <input
                      :id="`edit-${sub.id}`"
                      v-model="editingName"
                      class="input py-2"
                      :class="{ 'input-error': !!editingError }"
                      type="text"
                      maxlength="120"
                      @keyup.enter="saveEdit(sub.id)"
                      @keyup.esc="cancelEdit"
                    />
                    <p v-if="editingError" class="mt-1 text-xs text-danger">{{ editingError }}</p>
                  </template>
                  <label
                    v-else
                    :for="`sub-${sub.id}`"
                    class="block cursor-pointer text-sm leading-6"
                    :class="sub.completed ? 'text-text-muted line-through decoration-[var(--strike)]' : 'text-text-strong'"
                  >
                    {{ sub.nome }}
                  </label>
                </div>

                <div class="flex shrink-0 items-center gap-1">
                  <template v-if="editingId === sub.id">
                    <button class="btn-icon h-8 w-8 text-[var(--success-icon)] hover:bg-[var(--success-surface)] hover:text-[var(--success-icon)]" aria-label="Salvar subtarefa" @click="saveEdit(sub.id)">
                      <Check class="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button class="btn-icon h-8 w-8" aria-label="Cancelar edição" @click="cancelEdit">
                      <XCircle class="h-4 w-4" aria-hidden="true" />
                    </button>
                  </template>
                  <template v-else>
                    <button class="btn-icon h-8 w-8" aria-label="Editar subtarefa" @click="startEdit(sub.id, sub.nome)">
                      <Pencil class="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button class="btn-icon h-8 w-8 hover:bg-danger-soft hover:text-danger" aria-label="Excluir subtarefa" @click="$emit('delete-subtask', { taskId: task.id, subtaskId: sub.id })">
                      <Trash2 class="h-4 w-4" aria-hidden="true" />
                    </button>
                  </template>
                </div>
              </div>

              <p v-if="task.subtasks.length === 0" class="rounded-lg border border-dashed border-border bg-subtle/50 px-4 py-6 text-center text-sm text-text-muted">
                Nenhuma subtarefa ainda. Adicione a primeira para acompanhar o progresso.
              </p>
            </div>

            <form class="mt-4" @submit.prevent="submitNew">
              <label for="new-subtask" class="label">Nova subtarefa</label>
              <div class="flex gap-2">
                <input
                  id="new-subtask"
                  v-model="newSubtask"
                  class="input"
                  :class="{ 'input-error': !!newSubtaskError }"
                  type="text"
                  maxlength="120"
                  placeholder="Ex.: Revisar conteúdo"
                  @input="newSubtaskError = null"
                />
                <button type="submit" class="btn-secondary shrink-0">
                  <Plus class="h-4 w-4" aria-hidden="true" />
                  <span class="hidden sm:inline">Adicionar</span>
                </button>
              </div>
              <p v-if="newSubtaskError" class="mt-1.5 text-xs text-danger">{{ newSubtaskError }}</p>
            </form>
          </section>
        </div>

        <div class="flex flex-col-reverse gap-3 border-t border-border px-5 py-4 sm:flex-row sm:justify-between sm:px-6">
          <button class="btn-ghost justify-center text-danger hover:bg-danger-soft hover:text-danger" @click="$emit('delete-task', task)">
            <Trash2 class="h-4 w-4" aria-hidden="true" />
            Excluir tarefa
          </button>
          <button class="btn-primary" @click="$emit('edit-task', task)">
            <Pencil class="h-4 w-4" aria-hidden="true" />
            Editar tarefa
          </button>
        </div>
      </aside>
    </div>
  </Teleport>
</template>
