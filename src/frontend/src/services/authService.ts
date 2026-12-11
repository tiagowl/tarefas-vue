import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut
} from 'firebase/auth'
import { getFirebase, hasFirebaseConfig } from '@/lib/firebase'

/** Conta única autorizada a usar o sistema. */
export const ACCOUNT_EMAIL = 'winkellandi123@gmail.com'

function accountPassword(): string {
  return String(import.meta.env.VITE_ACCOUNT_PASSWORD ?? '')
}

export interface AuthSession {
  uid: string
  email: string
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase()
}

export function isAllowedAccount(email: string): boolean {
  return normalizeEmail(email) === ACCOUNT_EMAIL
}

function authCode(error: unknown): string {
  return typeof error === 'object' && error && 'code' in error ? String((error as { code: string }).code) : ''
}

export function authErrorMessage(error: unknown): string {
  switch (authCode(error)) {
    case 'auth/configuration-not-found':
    case 'auth/operation-not-allowed':
      return 'O login por e-mail ainda não está habilitado no Firebase. Em Authentication, ative o provedor E-mail/senha e tente de novo.'
    case 'auth/invalid-email':
      return 'Informe um e-mail válido.'
    case 'auth/missing-password':
    case 'auth/weak-password':
      return 'A senha precisa ter pelo menos 6 caracteres.'
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
    case 'auth/invalid-login-credentials':
      return 'E-mail ou senha incorretos.'
    case 'auth/unauthorized-account':
      return `Use a conta ${ACCOUNT_EMAIL} para entrar.`
    case 'auth/too-many-requests':
      return 'Muitas tentativas. Aguarde um pouco e tente novamente.'
    case 'auth/network-request-failed':
      return 'Sem conexão com o Firebase. Verifique a internet.'
    case 'auth/email-already-in-use':
      return 'E-mail ou senha incorretos.'
    default:
      return 'Não foi possível entrar. Tente novamente.'
  }
}

function toSession(user: { uid: string; email?: string | null }): AuthSession {
  return { uid: user.uid, email: user.email ?? ACCOUNT_EMAIL }
}

/**
 * Entra com e-mail e senha. No primeiro acesso da conta configurada, cria o usuário no Firebase.
 */
export async function signInWithPassword(email: string, password: string): Promise<AuthSession> {
  if (!hasFirebaseConfig()) {
    throw Object.assign(new Error('Firebase não configurado.'), { code: 'auth/configuration-not-found' })
  }
  const normalized = normalizeEmail(email)
  if (!isAllowedAccount(normalized)) {
    throw Object.assign(new Error('Conta não autorizada.'), { code: 'auth/unauthorized-account' })
  }
  if (!password) {
    throw Object.assign(new Error('Senha obrigatória.'), { code: 'auth/missing-password' })
  }

  const { auth } = getFirebase()
  try {
    const cred = await signInWithEmailAndPassword(auth, normalized, password)
    return toSession(cred.user)
  } catch (error) {
    const code = authCode(error)
    const canProvision =
      code === 'auth/user-not-found' ||
      code === 'auth/invalid-credential' ||
      code === 'auth/invalid-login-credentials'
    if (!canProvision) throw error

    const expected = accountPassword()
    if (!expected || password !== expected) {
      throw Object.assign(new Error('E-mail ou senha incorretos.'), { code: 'auth/invalid-credential' })
    }

    try {
      const created = await createUserWithEmailAndPassword(auth, normalized, password)
      return toSession(created.user)
    } catch (createError) {
      if (authCode(createError) === 'auth/email-already-in-use') {
        throw Object.assign(new Error('E-mail ou senha incorretos.'), { code: 'auth/invalid-credential' })
      }
      throw createError
    }
  }
}

export function watchAuth(onChange: (session: AuthSession | null) => void): () => void {
  if (!hasFirebaseConfig()) {
    onChange(null)
    return () => {}
  }
  const { auth } = getFirebase()
  return onAuthStateChanged(auth, (user: { uid: string; email?: string | null } | null) => {
    if (!user) {
      onChange(null)
      return
    }
    if (!isAllowedAccount(user.email ?? '')) {
      signOut(auth).catch(() => {})
      onChange(null)
      return
    }
    onChange(toSession(user))
  })
}

export async function signOutCurrent(): Promise<void> {
  if (!hasFirebaseConfig()) return
  const { auth } = getFirebase()
  await signOut(auth)
}
