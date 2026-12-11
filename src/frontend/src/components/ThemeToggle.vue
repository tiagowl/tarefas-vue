<script setup lang="ts">
import { Moon, Sun } from 'lucide-vue-next'
import { useThemeStore } from '@/stores/theme'

const theme = useThemeStore()
</script>

<template>
  <button
    type="button"
    class="btn-secondary"
    :aria-pressed="theme.isDark"
    :aria-label="theme.isDark ? 'Ativar tema claro' : 'Ativar tema escuro'"
    @click="theme.toggle()"
  >
    <Sun v-if="theme.isDark" class="h-4 w-4" aria-hidden="true" />
    <Moon v-else class="h-4 w-4" aria-hidden="true" />
    <span>{{ theme.isDark ? 'Claro' : 'Escuro' }}</span>
  </button>
</template>
