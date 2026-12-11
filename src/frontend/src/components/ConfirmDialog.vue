<script setup lang="ts">
import { AlertTriangle, X } from 'lucide-vue-next'

withDefaults(
  defineProps<{
    open: boolean
    title: string
    message: string
    confirmLabel?: string
    cancelLabel?: string
    danger?: boolean
    busy?: boolean
  }>(),
  {
    confirmLabel: 'Confirmar',
    cancelLabel: 'Cancelar',
    danger: false,
    busy: false
  }
)

defineEmits<{
  (e: 'confirm'): void
  (e: 'cancel'): void
}>()
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" :aria-label="title">
      <button class="absolute inset-0 bg-[var(--overlay)]" aria-label="Fechar" @click="$emit('cancel')" />
      <div class="relative z-10 w-full max-w-md rounded-xl border border-border bg-surface p-6 shadow-overlay">
        <div class="flex items-start gap-4">
          <div class="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full" :class="danger ? 'bg-danger-soft text-danger' : 'bg-brand-soft text-brand'">
            <AlertTriangle class="h-5 w-5" aria-hidden="true" />
          </div>
          <div class="min-w-0 flex-1">
            <h2 class="text-lg font-semibold text-text-strong">{{ title }}</h2>
            <p class="mt-2 text-sm leading-6 text-text-muted">{{ message }}</p>
          </div>
          <button class="btn-icon -mr-2 -mt-2" aria-label="Fechar diálogo" @click="$emit('cancel')">
            <X class="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <div class="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button class="btn-secondary" :disabled="busy" @click="$emit('cancel')">{{ cancelLabel }}</button>
          <button :class="danger ? 'btn-danger' : 'btn-primary'" :disabled="busy" @click="$emit('confirm')">
            {{ busy ? 'Processando...' : confirmLabel }}
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
