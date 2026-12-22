export interface CartItem {
  /** productId + variantId; aynı ürünün iki seçeneği ayrı satırdır */
  key: string
  productId: string
  slug: string
  name: string
  image: string
  unitPrice: number
  oldPrice: number | null
  quantity: number
  stock: number
  variantId: string | null
  variantLabel: string | null
}

export interface Coupon {
  code: string
  percent: number
}

export interface CartTotals {
  subtotal: number
  discount: number
  shipping: number
  total: number
  /** Ücretsiz kargoya kalan tutar */
  freeShippingRemaining: number
}
