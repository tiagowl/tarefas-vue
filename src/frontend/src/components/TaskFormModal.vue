<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { Plus, Trash2, X } from 'lucide-vue-next'
import type { Task, TaskInput } from '@/domain/task'
import { validateSubtaskName, validateTaskInput, type ValidationErrors } from '@/domain/validators'

const props = defineProps<{
  open: boolean
  task?: Task | null
  busy?: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'submit', payload: TaskInput): void
}>()

const isEdit = computed(() => Boolean(props.task))

const form = reactive<TaskInput>({
  nome: '',
  descricao: '',
  data: ''
})

const errors = reactive<ValidationErrors>({})
const touched = reactive({ nome: false, descricao: false, data: false })
const draftSubtasks = ref<string[]>([])
const subtaskDraft = ref('')
const subtaskError = ref<string | null>(null)

function reset() {
  form.nome = props.task?.nome ?? ''
  form.descricao = props.task?.descricao ?? ''
  form.data = props.task?.data ?? new Date().toISOString().slice(0, 10)
  errors.nome = undefined
  errors.descricao = undefined
  errors.data = undefined
  touched.nome = false
  touched.descricao = false
  touched.data = false
  draftSubtasks.value = []
  subtaskDraft.value = ''
  subtaskError.value = null
}

function addDraftSubtask() {
  const err = validateSubtaskName(subtaskDraft.value)
  if (err) {
    subtaskError.value = err
    return false
  }
  draftSubtasks.value = [...draftSubtasks.value, subtaskDraft.value.trim()]
  subtaskDraft.value = ''
  subtaskError.value = null
  return true
}

function removeDraftSubtask(index: number) {
  draftSubtasks.value = draftSubtasks.value.filter((_, i) => i !== index)
}

watch(
  () => [props.open, props.task?.id],
  () => {
    if (props.open) reset()
  },
  { immediate: true }
)

function validateField(field: keyof ValidationErrors) {
  const next = validateTaskInput({ ...form })
  errors[field] = next[field]
}

function onBlur(field: keyof ValidationErrors) {
  touched[field] = true
  validateField(field)
}

function submit() {
  touched.nome = true
  touched.descricao = true
  touched.data = true
  const next = validateTaskInput({ ...form })
  errors.nome = next.nome
  errors.descricao = next.descricao
  errors.data = next.data
  if (!isEdit.value && subtaskDraft.value.trim() && !addDraftSubtask()) return
  if (Object.keys(next).length > 0) return
  emit('submit', {
    nome: form.nome.trim(),
    descricao: form.descricao.trim(),
    data: form.data,
    subtasks: isEdit.value ? undefined : [...draftSubtasks.value]
  })
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') emit('close')
}
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4" @keydown="onKeydown">
      <button class="absolute inset-0 bg-[var(--overlay)]" aria-label="Fechar modal" @click="$emit('close')" />
      <div
        class="relative z-10 flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-2xl border border-border bg-surface shadow-overlay sm:max-w-2xl sm:rounded-2xl"
        role="dialog"
        aria-modal="true"
        :aria-label="isEdit ? 'Editar tarefa' : 'Nova tarefa'"
      >
        <div class="flex items-start justify-between gap-4 border-b border-border px-5 py-4 sm:px-6">
          <div>
            <h2 class="text-lg font-semibold text-text-strong">{{ isEdit ? 'Editar tarefa' : 'Nova tarefa' }}</h2>
            <p class="mt-1 text-sm text-text-muted">
              {{ isEdit ? 'Atualize as informações da tarefa.' : 'Defina o essencial e, se quiser, já inclua as subtarefas.' }}
            </p>
          </div>
          <button class="btn-icon -mr-2 -mt-1" aria-label="Fechar" @click="$emit('close')">
            <X class="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <form class="overflow-y-auto px-5 py-5 sm:px-6" @submit.prevent="submit" novalidate>
          <div class="space-y-5">
            <div>
              <label for="task-name" class="label">Nome <span class="text-danger">*</span></label>
              <input
                id="task-name"
                v-model="form.nome"
                class="input"
                :class="{ 'input-error': touched.nome && !!errors.nome }"
                type="text"
                name="nome"
                maxlength="120"
                placeholder="Ex.: Preparar apresentação"
                autocomplete="off"
                :aria-invalid="touched.nome && !!errors.nome"
                aria-describedby="task-name-error"
                @blur="onBlur('nome')"
                @input="touched.nome && validateField('nome')"
              />
              <div class="mt-1.5 flex items-start justify-between gap-3">
                <p id="task-name-error" class="min-h-[1.25rem] text-xs text-danger" role="status">
                  {{ touched.nome && errors.nome ? errors.nome : '' }}
                </p>
                <span class="shrink-0 text-xs tabular-nums text-text-muted">{{ form.nome.length }}/120</span>
              </div>
            </div>

            <div>
              <label for="task-desc" class="label">Descrição <span class="font-normal text-text-muted">(opcional)</span></label>
              <textarea
                id="task-desc"
                v-model="form.descricao"
                class="input min-h-[110px] resize-y"
                :class="{ 'input-error': touched.descricao && !!errors.descricao }"
                name="descricao"
                maxlength="1000"
                placeholder="Adicione contexto, links ou observações"
                aria-describedby="task-desc-error"
                @blur="onBlur('descricao')"
                @input="touched.descricao && validateField('descricao')"
              />
              <div class="mt-1.5 flex items-start justify-between gap-3">
                <p id="task-desc-error" class="min-h-[1.25rem] text-xs text-danger" role="status">
                  {{ touched.descricao && errors.descricao ? errors.descricao : '' }}
                </p>
                <span class="shrink-0 text-xs tabular-nums text-text-muted">{{ form.descricao.length }}/1000</span>
              </div>
            </div>

            <div class="max-w-xs">
              <label for="task-date" class="label">Data <span class="text-danger">*</span></label>
              <input
                id="task-date"
                v-model="form.data"
                class="input"
                :class="{ 'input-error': touched.data && !!errors.data }"
                type="date"
                name="data"
                :aria-invalid="touched.data && !!errors.data"
                aria-describedby="task-date-error"
                @blur="onBlur('data')"
                @change="onBlur('data')"
              />
              <p id="task-date-error" class="mt-1.5 min-h-[1.25rem] text-xs text-danger" role="status">
                {{ touched.data && errors.data ? errors.data : '' }}
              </p>
            </div>

            <div v-if="!isEdit">
              <label for="task-subtask" class="label">Subtarefas <span class="font-normal text-text-muted">(opcional)</span></label>
              <ul v-if="draftSubtasks.length" class="mb-3 space-y-2">
                <li
                  v-for="(nome, index) in draftSubtasks"
                  :key="`${index}-${nome}`"
                  class="flex items-center gap-3 rounded-lg border border-border bg-surface px-3 py-2.5"
                >
                  <span class="min-w-0 flex-1 text-sm text-text-strong">{{ nome }}</span>
                  <button
                    type="button"
                    class="btn-icon h-8 w-8 hover:bg-danger-soft hover:text-danger"
                    :aria-label="`Remover subtarefa ${nome}`"
                    @click="removeDraftSubtask(index)"
                  >
                    <Trash2 class="h-4 w-4" aria-hidden="true" />
                  </button>
                </li>
              </ul>
              <div class="flex gap-2">
                <input
                  id="task-subtask"
                  v-model="subtaskDraft"
                  class="input"
                  :class="{ 'input-error': !!subtaskError }"
                  type="text"
                  maxlength="120"
                  placeholder="Ex.: Revisar conteúdo"
                  autocomplete="off"
                  :aria-invalid="!!subtaskError"
                  aria-describedby="task-subtask-error"
                  @input="subtaskError = null"
                  @keydown.enter.prevent="addDraftSubtask"
                />
                <button type="button" class="btn-secondary shrink-0" @click="addDraftSubtask">
                  <Plus class="h-4 w-4" aria-hidden="true" />
                  <span class="hidden sm:inline">Adicionar</span>
                </button>
              </div>
              <p id="task-subtask-error" class="mt-1.5 min-h-[1.25rem] text-xs text-danger" role="status">
                {{ subtaskError || '' }}
              </p>
            </div>
          </div>

          <div class="mt-8 flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:justify-end">
            <button type="button" class="btn-secondary" :disabled="busy" @click="$emit('close')">Cancelar</button>
            <button type="submit" class="btn-primary" :disabled="busy">
              {{ busy ? 'Salvando...' : isEdit ? 'Salvar alterações' : 'Criar tarefa' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </Teleport>
</template>
