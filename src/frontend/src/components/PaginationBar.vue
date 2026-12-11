<script setup lang="ts">
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'

const props = defineProps<{
  currentPage: number
  totalPages: number
  totalItems: number
  pageSize: number
}>()

defineEmits<{
  (e: 'update:page', page: number): void
}>()

function rangeLabel() {
  if (props.totalItems === 0) return '0 de 0'
  const start = (props.currentPage - 1) * props.pageSize + 1
  const end = Math.min(props.currentPage * props.pageSize, props.totalItems)
  return `${start}–${end} de ${props.totalItems}`
}
</script>

<template>
  <div v-if="totalItems > 0" class="flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
    <p class="text-sm text-text-muted">
      Exibindo <span class="font-medium tabular-nums text-text">{{ rangeLabel() }}</span> tarefas
    </p>
    <div class="flex items-center gap-2">
      <button
        class="btn-secondary px-3 py-2"
        :disabled="currentPage <= 1"
        aria-label="Página anterior"
        @click="$emit('update:page', currentPage - 1)"
      >
        <ChevronLeft class="h-4 w-4" aria-hidden="true" />
        <span class="hidden sm:inline">Anterior</span>
      </button>
      <span class="min-w-[7rem] text-center text-sm tabular-nums text-text-muted" aria-live="polite">
        Página <span class="font-medium text-text">{{ currentPage }}</span> de {{ totalPages }}
      </span>
      <button
        class="btn-secondary px-3 py-2"
        :disabled="currentPage >= totalPages"
        aria-label="Próxima página"
        @click="$emit('update:page', currentPage + 1)"
      >
        <span class="hidden sm:inline">Próxima</span>
        <ChevronRight class="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  </div>
</template>
