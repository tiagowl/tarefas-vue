<script setup lang="ts">
import { computed } from 'vue'
import type { TaskStatus } from '@/domain/task'

const props = withDefaults(
  defineProps<{
    done: number
    total: number
    status?: TaskStatus
    showLabel?: boolean
  }>(),
  { status: 'todo', showLabel: true }
)

const percent = computed(() => {
  if (!props.total) return 0
  return Math.round((props.done / props.total) * 100)
})

const barClass = computed(() => {
  if (props.status === 'done') return 'bg-progress-done'
  if (props.status === 'doing') return 'bg-progress-doing'
  return 'bg-progress-todo'
})
</script>

<template>
  <div>
    <div class="mb-1.5 flex items-center justify-between gap-3" v-if="showLabel">
      <span class="text-xs text-text-muted">Progresso</span>
      <span class="text-xs font-medium tabular-nums text-text">
        {{ total === 0 ? 'Sem subtarefas' : `${done}/${total} concluídas` }}
      </span>
    </div>
    <div
      class="h-2 w-full overflow-hidden rounded-full bg-progress-track"
      role="progressbar"
      :aria-valuenow="percent"
      aria-valuemin="0"
      aria-valuemax="100"
      :aria-label="`Progresso: ${done} de ${total} subtarefas concluídas`"
    >
      <div class="h-full rounded-full transition-all duration-slow" :class="barClass" :style="{ width: `${percent}%` }" />
    </div>
  </div>
</template>
