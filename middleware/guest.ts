/** Giriş yapmış kullanıcı giriş ve kayıt sayfalarını görmez. */
export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const auth = useAuthStore()
  await auth.waitUntilReady()
  if (auth.isSignedIn) return navigateTo(safeRedirect(to.query.redirect))
})
