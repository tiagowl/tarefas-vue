<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { CheckCircle2 } from 'lucide-vue-next'
import { useAuthStore } from '@/stores/auth'
import ThemeToggle from '@/components/ThemeToggle.vue'
import { ACCOUNT_EMAIL, authErrorMessage } from '@/services/authService'

const auth = useAuthStore()
const router = useRouter()
const route = useRoute()

const email = ref(ACCOUNT_EMAIL)
const password = ref('')
const localError = ref<string | null>(null)

function safeRedirect(value: unknown): string {
  if (typeof value !== 'string') return '/'
  if (!value.startsWith('/') || value.startsWith('//')) return '/'
  return value
}

async function submit() {
  localError.value = null
  try {
    await auth.login(email.value, password.value)
    await router.replace(safeRedirect(route.query.redirect))
  } catch (err) {
    localError.value = auth.error || authErrorMessage(err)
  }
}
</script>

<template>
  <div class="relative flex min-h-screen items-center justify-center px-4 py-10">
    <div class="absolute right-4 top-4">
      <ThemeToggle />
    </div>
    <div class="w-full max-w-md">
      <div class="mb-6 flex items-center gap-3">
        <div class="flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-brand-contrast shadow-sm">
          <CheckCircle2 class="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <p class="text-sm font-medium text-brand">Tarefas Vue</p>
          <h1 class="text-2xl font-bold tracking-tight text-text-strong">Entrar</h1>
        </div>
      </div>

      <form class="card p-6 sm:p-8" @submit.prevent="submit" novalidate>
        <p class="text-sm leading-6 text-text-muted">
          O acesso é da conta configurada. As tarefas ficam vinculadas a esse usuário.
        </p>

        <div class="mt-6">
          <label for="login-email" class="label">E-mail</label>
          <input
            id="login-email"
            v-model="email"
            class="input"
            type="email"
            name="email"
            autocomplete="username"
            required
            :disabled="auth.submitting"
          />
        </div>

        <div class="mt-4">
          <label for="login-password" class="label">Senha</label>
          <input
            id="login-password"
            v-model="password"
            class="input"
            type="password"
            name="password"
            autocomplete="current-password"
            required
            :disabled="auth.submitting"
          />
        </div>

        <p v-if="localError" class="mt-4 rounded-lg border border-[var(--danger-border)] bg-[var(--danger-surface)] px-3 py-2 text-sm text-[var(--danger-text)]" role="alert">
          {{ localError }}
        </p>

        <button class="btn-primary mt-6 w-full" type="submit" :disabled="auth.submitting">
          {{ auth.submitting ? 'Entrando...' : 'Entrar' }}
        </button>
      </form>
    </div>
  </div>
</template>
