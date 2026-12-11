<script setup lang="ts">
import type { Component } from 'vue'

defineProps<{
  icon?: Component
  title: string
  description: string
  actionLabel?: string
}>()

defineEmits<{
  (e: 'action'): void
}>()
</script>

<template>
  <div class="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-surface px-6 py-12 text-center">
    <div v-if="icon" class="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft text-brand">
      <component :is="icon" class="h-7 w-7" aria-hidden="true" />
    </div>
    <h3 class="text-base font-semibold text-text-strong">{{ title }}</h3>
    <p class="mt-2 max-w-md text-sm leading-6 text-text-muted">{{ description }}</p>
    <button v-if="actionLabel" class="btn-primary mt-5" @click="$emit('action')">
      {{ actionLabel }}
    </button>
    <slot />
  </div>
</template>
