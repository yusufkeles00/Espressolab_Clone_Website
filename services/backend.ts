import type { Address, AddressInput, AppUser, Order, OrderInput, Review, ReviewInput, SavedCart, SignUpInput, UserProfile } from '~/types'

/**
 * Kullanıcıya özel verinin tek kapısı. Firebase ayarı varsa Firebase, yoksa tarayıcıda
 * çalışan yerel sürüm kullanılır. Sayfa ve store'lar hangisinin çalıştığını bilmez.
 */
export interface Backend {
  mode: 'firebase' | 'local'
  onAuthChange: (callback: (user: AppUser | null) => void) => () => void
  signIn: (email: string, password: string) => Promise<AppUser>
  signUp: (input: SignUpInput) => Promise<AppUser>
  signOut: () => Promise<void>
  resetPassword: (email: string) => Promise<void>
  updateDisplayName: (name: string) => Promise<void>

  getProfile: (uid: string) => Promise<UserProfile | null>
  saveProfile: (uid: string, profile: UserProfile) => Promise<void>

  listAddresses: (uid: string) => Promise<Address[]>
  saveAddress: (uid: string, input: AddressInput, id?: string) => Promise<Address>
  deleteAddress: (uid: string, id: string) => Promise<void>

  listOrders: (uid: string) => Promise<Order[]>
  getOrder: (uid: string, id: string) => Promise<Order | null>
  createOrder: (uid: string, input: OrderInput) => Promise<Order>

  getCart: (uid: string) => Promise<SavedCart | null>
  saveCart: (uid: string, cart: SavedCart) => Promise<void>
  getFavorites: (uid: string) => Promise<string[]>
  saveFavorites: (uid: string, ids: string[]) => Promise<void>

  listProductReviews: (productId: string) => Promise<Review[]>
  listUserReviews: (uid: string) => Promise<Review[]>
  createReview: (user: AppUser, input: ReviewInput) => Promise<Review>
  deleteReview: (id: string) => Promise<void>
}

export type BackendErrorCode =
  | 'invalid-credentials' | 'email-in-use' | 'weak-password' | 'too-many-requests'
  | 'network' | 'permission' | 'not-found' | 'timeout'
  /** Firebase konsolunda eksik ayar: giriş yöntemi kapalı, API anahtarı hatalı, veritabanı yok */
  | 'provider-disabled' | 'bad-config' | 'no-database'
  | 'unknown'

export class BackendError extends Error {
  constructor(public code: BackendErrorCode, message: string = code) {
    super(message)
    this.name = 'BackendError'
  }
}

/** Yeni kayıtlar en üstte */
export const newestFirst = <T extends { createdAt: string }>(list: T[]): T[] =>
  [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt))

export const orderNumber = (): string => `DH${Date.now().toString().slice(-8)}`
