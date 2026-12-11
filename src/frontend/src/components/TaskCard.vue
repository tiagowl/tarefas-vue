<script setup lang="ts">
import { computed } from 'vue'
import { Calendar, Pencil, Trash2, ChevronRight } from 'lucide-vue-next'
import type { Task } from '@/domain/task'
import { taskStatus, taskProgress } from '@/domain/deriveStatus'
import { formatDateBR } from '@/domain/taskUtils'
import StatusBadge from './StatusBadge.vue'
import ProgressBar from './ProgressBar.vue'

const props = defineProps<{
  task: Task
  compact?: boolean
}>()

const emit = defineEmits<{
  (e: 'open', task: Task): void
  (e: 'edit', task: Task): void
  (e: 'delete', task: Task): void
}>()

const status = computed(() => taskStatus(props.task))
const progress = computed(() => taskProgress(props.task))
</script>

<template>
  <article
    class="card group flex flex-col p-4 transition-all duration-base hover:-translate-y-0.5 hover:shadow-card-hover"
    :class="status === 'done' ? 'bg-subtle/80' : ''"
  >
    <div class="flex items-start justify-between gap-3">
      <button class="min-w-0 flex-1 text-left" @click="emit('open', task)" :aria-label="`Abrir detalhes da tarefa ${task.nome}`">
        <h3 class="truncate text-base font-semibold text-text-strong" :class="status === 'done' ? 'line-through decoration-[var(--strike)]' : ''">
          {{ task.nome }}
        </h3>
      </button>
      <StatusBadge :status="status" size="sm" />
    </div>

    <p v-if="!compact" class="mt-2 line-clamp-2 text-sm leading-6 text-text-muted">
      {{ task.descricao || 'Sem descrição.' }}
    </p>

    <div class="mt-4">
      <ProgressBar :done="progress.done" :total="progress.total" :status="status" />
    </div>

    <div class="mt-4 flex items-center justify-between gap-3 border-t border-border pt-3">
      <div class="inline-flex items-center gap-1.5 text-xs text-text-muted">
        <Calendar class="h-3.5 w-3.5" aria-hidden="true" />
        <span class="tabular-nums">{{ formatDateBR(task.data) }}</span>
      </div>

      <div class="flex items-center gap-1">
        <button class="btn-icon h-8 w-8" :aria-label="`Editar ${task.nome}`" @click="emit('edit', task)">
          <Pencil class="h-4 w-4" aria-hidden="true" />
        </button>
        <button class="btn-icon h-8 w-8 hover:bg-danger-soft hover:text-danger" :aria-label="`Excluir ${task.nome}`" @click="emit('delete', task)">
          <Trash2 class="h-4 w-4" aria-hidden="true" />
        </button>
        <button class="btn-icon h-8 w-8" :aria-label="`Abrir ${task.nome}`" @click="emit('open', task)">
          <ChevronRight class="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  </article>
</template>
