import type { CartItem, Coupon, Product, VariantOption } from '~/types'

export type AddResult = 'added' | 'limited' | 'out-of-stock'

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const coupon = ref<Coupon | null>(null)
  /** Kayıtlı sepet tarayıcıdan okunana kadar false; sayfa bu sırada iskelet gösterir. */
  const isReady = ref(false)

  const count = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0))
  const isEmpty = computed(() => items.value.length === 0)
  const totals = computed(() => cartTotals(items.value, coupon.value))

  const add = (product: Product, quantity: number, variant?: VariantOption): AddResult => {
    if (product.stock < 1) return 'out-of-stock'
    const key = variant ? `${product.id}:${variant.id}` : product.id
    const existing = items.value.find((item) => item.key === key)
    const wanted = (existing?.quantity ?? 0) + quantity
    const allowed = Math.min(wanted, product.stock)
    if (existing) {
      existing.quantity = allowed
    } else {
      items.value.push({
        key, productId: product.id, slug: product.slug, name: product.name, image: product.images[0] ?? '',
        unitPrice: product.price, oldPrice: product.oldPrice, quantity: allowed, stock: product.stock,
        variantId: variant?.id ?? null, variantLabel: variant?.label ?? null,
      })
    }
    return allowed < wanted ? 'limited' : 'added'
  }

  const setQuantity = (key: string, quantity: number): void => {
    const item = items.value.find((entry) => entry.key === key)
    if (item) item.quantity = Math.min(Math.max(1, quantity), item.stock)
  }
  const remove = (key: string): void => { items.value = items.value.filter((item) => item.key !== key) }
  const clear = (): void => {
    items.value = []
    coupon.value = null
  }

  const applyCoupon = (code: string): boolean => {
    const match = DEMO_COUPONS.find((entry) => entry.code === code.trim().toUpperCase())
    if (match) coupon.value = match
    return match !== undefined
  }
  const removeCoupon = (): void => { coupon.value = null }

  /** Kayıtlı sepeti yükler (plugins/persist.client.ts çağırır). */
  const restore = (saved: { items: CartItem[]; coupon: Coupon | null } | null): void => {
    if (saved) {
      items.value = saved.items
      coupon.value = saved.coupon
    }
    isReady.value = true
  }

  return { items, coupon, isReady, count, isEmpty, totals, add, setQuantity, remove, clear, applyCoupon, removeCoupon, restore }
})
