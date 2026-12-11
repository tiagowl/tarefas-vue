<script setup lang="ts">
import { X, CheckCircle2, AlertCircle, Info } from 'lucide-vue-next'
import { useUiStore } from '@/stores/ui'

const ui = useUiStore()

function icon(type: string) {
  if (type === 'success') return CheckCircle2
  if (type === 'error') return AlertCircle
  return Info
}

function tone(type: string) {
  if (type === 'success') return 'border-[var(--success-border)] bg-[var(--success-surface)] text-[var(--success-text)]'
  if (type === 'error') return 'border-[var(--danger-border)] bg-[var(--danger-surface)] text-[var(--danger-text)]'
  return 'border-border bg-surface text-text-strong'
}
</script>

<template>
  <div class="pointer-events-none fixed right-4 top-4 z-[60] flex w-[min(92vw,24rem)] flex-col gap-2" aria-live="polite" aria-atomic="true">
    <TransitionGroup name="toast">
      <div
        v-for="toast in ui.toasts"
        :key="toast.id"
        class="pointer-events-auto flex items-start gap-3 rounded-xl border px-4 py-3 shadow-overlay"
        :class="tone(toast.type)"
        role="status"
      >
        <component :is="icon(toast.type)" class="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
        <p class="flex-1 text-sm leading-5">{{ toast.message }}</p>
        <button class="btn-icon -mr-1 -mt-1 h-8 w-8" aria-label="Fechar notificação" @click="ui.dismissToast(toast.id)">
          <X class="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 200ms ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(-8px) scale(0.98);
}
</style>
