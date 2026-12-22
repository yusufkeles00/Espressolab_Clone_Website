import type { CartItem, Coupon } from '~/types'

const CART_KEY = 'ec-cart-v1'
const FAVORITES_KEY = 'ec-favorites-v1'

const read = <T>(key: string): T | null => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) as T : null
  } catch {
    return null
  }
}
const write = (key: string, value: unknown): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Gizli sekme veya dolu depolama: sepet yalnızca bu oturumda yaşar.
  }
}

/** Misafir sepetini ve favorileri tarayıcıda saklar. */
export default defineNuxtPlugin((nuxtApp) => {
  const cart = useCartStore()
  const favorites = useFavoritesStore()

  // Hidrasyon bitmeden okunursa sunucunun ürettiği HTML ile uyuşmazlık oluşur.
  nuxtApp.hooks.hookOnce('app:suspense:resolve', () => {
    cart.restore(read<{ items: CartItem[]; coupon: Coupon | null }>(CART_KEY))
    favorites.restore(read<string[]>(FAVORITES_KEY))
    cart.$subscribe(() => write(CART_KEY, { items: cart.items, coupon: cart.coupon }))
    favorites.$subscribe(() => write(FAVORITES_KEY, favorites.ids))
  })
})
