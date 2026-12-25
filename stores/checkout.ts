import type { Address, OrderTotals, ShippingMethod, ShippingMethodId } from '~/types'

/** Ödeme adımları arasında taşınan seçimler. Sayfa yenilenirse adres adımından başlanır. */
export const useCheckoutStore = defineStore('checkout', () => {
  const cart = useCartStore()
  const address = ref<Address | null>(null)
  const shippingId = ref<ShippingMethodId>('standard')
  /** Kargo adımı tamamlandı mı */
  const hasShipping = ref(false)

  // Standart kargo ücreti sepet kuralından gelir (750 TL üzeri ücretsiz).
  const methods = computed(() => shippingMethods(cart.totals.shipping))
  const shipping = computed<ShippingMethod>(() => methods.value.find((method) => method.id === shippingId.value) ?? methods.value[0]!)
  const totals = computed<OrderTotals>(() => {
    const { subtotal, discount } = cart.totals
    return { subtotal, discount, shipping: shipping.value.price, total: Math.round((subtotal - discount + shipping.value.price) * 100) / 100 }
  })

  const reset = (): void => {
    address.value = null
    shippingId.value = 'standard'
    hasShipping.value = false
  }

  return { address, shippingId, hasShipping, methods, shipping, totals, reset }
})
