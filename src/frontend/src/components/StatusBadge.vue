<script setup lang="ts">
import { Circle, Clock3, CheckCircle2 } from 'lucide-vue-next'
import type { TaskStatus } from '@/domain/task'
import { STATUS_LABELS } from '@/domain/task'

const props = defineProps<{
  status: TaskStatus
  size?: 'sm' | 'md'
}>()

const config = {
  todo: {
    class: 'bg-status-todo-bg text-status-todo border-[var(--status-todo-border)]',
    icon: Circle
  },
  doing: {
    class: 'bg-status-doing-bg text-status-doing border-[var(--status-doing-border)]',
    icon: Clock3
  },
  done: {
    class: 'bg-status-done-bg text-status-done border-[var(--status-done-border)]',
    icon: CheckCircle2
  }
} as const
</script>

<template>
  <span
    class="inline-flex items-center gap-1.5 rounded-full border font-medium"
    :class="[config[props.status].class, props.size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs']"
    :aria-label="`Status: ${STATUS_LABELS[props.status]}`"
  >
    <component :is="config[props.status].icon" :class="props.size === 'sm' ? 'h-3 w-3' : 'h-3.5 w-3.5'" aria-hidden="true" />
    <span>{{ STATUS_LABELS[props.status] }}</span>
  </span>
</template>
