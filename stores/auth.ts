import type { AppUser } from '~/types'
import type { Backend } from '~/services/backend'

export type AuthStatus = 'loading' | 'guest' | 'signed-in'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<AppUser | null>(null)
  const status = ref<AuthStatus>('loading')
  const mode = ref<Backend['mode'] | null>(null)

  const isSignedIn = computed(() => status.value === 'signed-in')
  const firstName = computed(() => user.value?.displayName.split(' ')[0] || user.value?.email.split('@')[0] || '')

  // İlk oturum bilgisi gelene kadar middleware'ler bekler.
  let markReady: () => void = () => undefined
  const ready = new Promise<void>((resolve) => { markReady = resolve })
  const waitUntilReady = (): Promise<void> => ready

  const setUser = (next: AppUser | null): void => {
    user.value = next
    status.value = next ? 'signed-in' : 'guest'
    markReady()
  }

  /** plugins/backend.client.ts çağırır */
  const connect = (backend: Backend): void => {
    mode.value = backend.mode
    backend.onAuthChange(setUser)
  }

  return { user, status, mode, isSignedIn, firstName, setUser, connect, waitUntilReady }
})
