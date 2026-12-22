import type { CartItem, CartTotals, Coupon } from '~/types'

export const FREE_SHIPPING_LIMIT = 750
export const SHIPPING_FEE = 79.9

/** Demo kuponları. Gerçek bir sitede doğrulama sunucuda yapılırdı. */
export const DEMO_COUPONS: Coupon[] = [
  { code: 'DEMO10', percent: 10 },
  { code: 'DEMO20', percent: 20 },
]

const round = (value: number): number => Math.round(value * 100) / 100

export const cartTotals = (items: CartItem[], coupon: Coupon | null): CartTotals => {
  const subtotal = round(items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0))
  const discount = coupon ? round((subtotal * coupon.percent) / 100) : 0
  const payable = subtotal - discount
  const shipping = items.length === 0 || payable >= FREE_SHIPPING_LIMIT ? 0 : SHIPPING_FEE
  return { subtotal, discount, shipping, total: round(payable + shipping), freeShippingRemaining: Math.max(0, round(FREE_SHIPPING_LIMIT - payable)) }
}
