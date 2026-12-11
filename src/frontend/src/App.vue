<script setup lang="ts">
import { watch } from 'vue'
import { RouterView } from 'vue-router'
import AppToastHost from '@/components/AppToastHost.vue'
import { useAuthStore } from '@/stores/auth'
import { useTasksStore } from '@/stores/tasks'
import { useThemeStore } from '@/stores/theme'

const auth = useAuthStore()
const tasksStore = useTasksStore()
const theme = useThemeStore()
theme.init()

watch(
  () => auth.session?.uid ?? null,
  (uid) => {
    if (uid) tasksStore.init(true)
    else tasksStore.teardown()
  },
  { immediate: true }
)
</script>

<template>
  <div class="min-h-screen bg-canvas">
    <RouterView />
    <AppToastHost />
  </div>
</template>
