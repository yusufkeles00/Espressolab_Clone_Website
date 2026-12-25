import type { Backend } from '~/services/backend'

/**
 * Firebase ayarları .env dosyasında varsa Firebase'e, yoksa tarayıcıdaki yerel demoya bağlanır.
 * Yalnızca tarayıcıda çalışır; sunucu tarafında kullanıcı verisi okunmaz.
 */
export default defineNuxtPlugin({
  name: 'backend',
  async setup() {
    const config = useRuntimeConfig().public
    const settings = {
      apiKey: config.firebaseApiKey,
      authDomain: config.firebaseAuthDomain,
      projectId: config.firebaseProjectId,
      appId: config.firebaseAppId,
    }
    const isConfigured = Object.values(settings).every((value) => typeof value === 'string' && value.length > 0)

    const backend: Backend = isConfigured
      ? (await import('~/services/firebaseBackend')).createFirebaseBackend(settings)
      : (await import('~/services/localBackend')).createLocalBackend()

    useAuthStore().connect(backend)
    return { provide: { backend } }
  },
})
