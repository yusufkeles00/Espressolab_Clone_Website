/** Giriş yapılmamışsa giriş sayfasına gönderir; giriş sonrası kaldığı sayfaya döner. */
export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const auth = useAuthStore()
  await auth.waitUntilReady()
  if (!auth.isSignedIn) return navigateTo({ path: '/giris-yap', query: { redirect: to.fullPath } })
})
