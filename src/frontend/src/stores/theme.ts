import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export type ThemeMode = 'light' | 'dark'

const STORAGE_KEY = 'tarefas-vue:theme'

function readTheme(): ThemeMode {
  if (typeof document === 'undefined') return 'light'
  const current = document.documentElement.dataset.theme
  if (current === 'dark' || current === 'light') return current
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function applyTheme(theme: ThemeMode) {
  document.documentElement.dataset.theme = theme
  document.documentElement.style.colorScheme = theme
  localStorage.setItem(STORAGE_KEY, theme)
}

export const useThemeStore = defineStore('theme', () => {
  const theme = ref<ThemeMode>(readTheme())
  const isDark = computed(() => theme.value === 'dark')

  function setTheme(next: ThemeMode) {
    theme.value = next
    applyTheme(next)
  }

  function toggle() {
    setTheme(theme.value === 'dark' ? 'light' : 'dark')
  }

  function init() {
    setTheme(readTheme())
  }

  return { theme, isDark, setTheme, toggle, init }
})
