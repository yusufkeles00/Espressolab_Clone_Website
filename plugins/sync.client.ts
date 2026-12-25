import type { CartItem, SavedCart } from '~/types'

/**
 * Giriş yapılınca misafir sepeti ve favoriler hesaptakilerle birleştirilir,
 * sonraki değişiklikler hesaba yazılır. Böylece başka cihazda da aynı sepet görünür.
 */
export default defineNuxtPlugin({
  name: 'sync',
  dependsOn: ['backend', 'persist'],
  setup() {
    const backend = useBackend()
    const auth = useAuthStore()
    const cart = useCartStore()
    const favorites = useFavoritesStore()
    let syncedUid: string | null = null
    let timer: ReturnType<typeof setTimeout> | undefined

    const mergeItems = (local: CartItem[], remote: CartItem[]): CartItem[] => {
      const merged = new Map(remote.map((item) => [item.key, item]))
      for (const item of local) {
        const existing = merged.get(item.key)
        merged.set(item.key, existing ? { ...existing, quantity: Math.min(item.stock, Math.max(item.quantity, existing.quantity)) } : item)
      }
      return [...merged.values()]
    }

    const pull = async (uid: string): Promise<void> => {
      try {
        const [savedCart, savedFavorites] = await Promise.all([backend.getCart(uid), backend.getFavorites(uid)])
        cart.restore({ items: mergeItems(cart.items, savedCart?.items ?? []), coupon: cart.coupon ?? savedCart?.coupon ?? null })
        favorites.restore([...new Set([...savedFavorites, ...favorites.ids])])
        syncedUid = uid
        push()
      } catch {
        // Hesaptaki sepet okunamazsa misafir sepetiyle devam edilir.
      }
    }

    const push = (): void => {
      clearTimeout(timer)
      const uid = syncedUid
      if (!uid) return
      timer = setTimeout(() => {
        const saved: SavedCart = { items: cart.items, coupon: cart.coupon }
        void Promise.all([backend.saveCart(uid, saved), backend.saveFavorites(uid, favorites.ids)]).catch(() => undefined)
      }, 600)
    }

    watch([() => auth.user?.uid, () => cart.isReady], ([uid, isReady]) => {
      if (!uid) syncedUid = null
      else if (isReady && uid !== syncedUid) void pull(uid)
    }, { immediate: true })
    watch([() => cart.items, () => cart.coupon, () => favorites.ids], push, { deep: true })
  },
})
