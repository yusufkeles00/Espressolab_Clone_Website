/** Boş sepetle ödeme adımlarına girilemez. */
export default defineNuxtRouteMiddleware(() => {
  if (import.meta.server) return
  const cart = useCartStore()
  if (cart.isReady && cart.isEmpty) return navigateTo('/alisveris/sepetim')
})
