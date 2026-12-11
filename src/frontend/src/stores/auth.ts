import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import {
  type AuthSession,
  authErrorMessage,
  signInWithPassword,
  signOutCurrent,
  watchAuth
} from '@/services/authService'

export const useAuthStore = defineStore('auth', () => {
  const session = ref<AuthSession | null>(null)
  const ready = ref(false)
  const submitting = ref(false)
  const error = ref<string | null>(null)

  let unsubscribe: (() => void) | null = null
  let initPromise: Promise<void> | null = null

  const isAuthenticated = computed(() => Boolean(session.value))

  function init() {
    if (ready.value) return Promise.resolve()
    if (initPromise) return initPromise
    initPromise = new Promise<void>((resolve) => {
      try {
        unsubscribe = watchAuth((next) => {
          session.value = next
          ready.value = true
          resolve()
        })
      } catch (err) {
        console.error(err)
        session.value = null
        ready.value = true
        resolve()
      }
    })
    return initPromise
  }

  async function login(email: string, password: string) {
    submitting.value = true
    error.value = null
    try {
      session.value = await signInWithPassword(email, password)
      return session.value
    } catch (err) {
      error.value = authErrorMessage(err)
      throw err
    } finally {
      submitting.value = false
    }
  }

  async function logout() {
    await signOutCurrent()
    session.value = null
    error.value = null
  }

  return {
    session,
    ready,
    submitting,
    error,
    isAuthenticated,
    init,
    login,
    logout
  }
})
