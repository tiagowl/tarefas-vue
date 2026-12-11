import { defineStore } from 'pinia'
import { ref } from 'vue'

export type ToastType = 'success' | 'error' | 'info'

export interface Toast {
  id: string
  type: ToastType
  message: string
}

export const useUiStore = defineStore('ui', () => {
  const toasts = ref<Toast[]>([])
  const globalLoading = ref(false)

  function pushToast(message: string, type: ToastType = 'info', timeout = 3200) {
    const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`
    toasts.value.push({ id, type, message })
    if (timeout > 0) {
      window.setTimeout(() => dismissToast(id), timeout)
    }
  }

  function dismissToast(id: string) {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }

  function notifySuccess(message: string) {
    pushToast(message, 'success')
  }
  function notifyError(message: string) {
    pushToast(message, 'error', 4500)
  }
  function notifyInfo(message: string) {
    pushToast(message, 'info')
  }

  return {
    toasts,
    globalLoading,
    pushToast,
    dismissToast,
    notifySuccess,
    notifyError,
    notifyInfo
  }
})
