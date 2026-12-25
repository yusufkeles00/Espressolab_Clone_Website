import type { CartItem, Coupon } from './cart'

/** Oturum açmış kullanıcı. Firebase ve yerel mod aynı biçimi döndürür. */
export interface AppUser {
  uid: string
  email: string
  displayName: string
}

export interface UserProfile {
  firstName: string
  lastName: string
  email: string
  phone: string
  createdAt: string
}

export interface SignUpInput {
  firstName: string
  lastName: string
  email: string
  phone: string
  password: string
}

export interface Address {
  id: string
  /** "Ev", "İş" gibi kısa ad */
  title: string
  fullName: string
  phone: string
  city: string
  district: string
  line: string
  postalCode: string
}

export type AddressInput = Omit<Address, 'id'>

export type ShippingMethodId = 'standard' | 'express' | 'pickup'

export interface ShippingMethod {
  id: ShippingMethodId
  label: string
  description: string
  price: number
}

export type OrderStatus = 'preparing' | 'shipped' | 'delivered' | 'cancelled'

export interface OrderItem {
  productId: string
  slug: string
  name: string
  image: string
  variantLabel: string | null
  unitPrice: number
  quantity: number
}

/** Kart bilgisinin yalnızca son dört hanesi saklanır. */
export interface PaymentSummary {
  holder: string
  last4: string
  installments: number
}

export interface OrderTotals {
  subtotal: number
  discount: number
  shipping: number
  total: number
}

export interface Order {
  id: string
  /** Kullanıcıya gösterilen sipariş numarası */
  number: string
  createdAt: string
  status: OrderStatus
  items: OrderItem[]
  address: AddressInput
  shipping: { id: ShippingMethodId; label: string; price: number }
  payment: PaymentSummary
  totals: OrderTotals
  couponCode: string | null
}

export type OrderInput = Omit<Order, 'id' | 'number' | 'createdAt' | 'status'>

export interface Review {
  id: string
  productId: string
  productSlug: string
  productName: string
  userId: string
  userName: string
  /** 1-5 arası tam sayı */
  rating: number
  text: string
  createdAt: string
}

export type ReviewInput = Pick<Review, 'productId' | 'productSlug' | 'productName' | 'rating' | 'text'>

export interface SavedCart {
  items: CartItem[]
  coupon: Coupon | null
}
