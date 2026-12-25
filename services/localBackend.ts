import type { Address, AppUser, Order, Review, SavedCart, UserProfile } from '~/types'
import { BackendError, newestFirst, orderNumber, type Backend } from './backend'
import { shortName } from './firebaseBackend'
import { demoAccount, demoData } from './localDemo'

/*
 * Firebase ayarı (.env) yokken kullanılan yedek. Veri yalnızca bu tarayıcıda, localStorage'da
 * tutulur. Böylece proje "npm install" sonrası ek ayar gerekmeden baştan sona denenebilir.
 * Şifreler düz metin değil, SHA-256 özetiyle saklanır; yine de bu yalnızca bir demodur.
 */

const PREFIX = 'demhane-local:'

interface LocalAccount extends AppUser {
  passwordHash: string
}

interface UserData {
  profile: UserProfile | null
  addresses: Address[]
  orders: Order[]
  cart: SavedCart | null
  favorites: string[]
}

const read = <T>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    return raw ? JSON.parse(raw) as T : fallback
  } catch {
    return fallback
  }
}
const write = (key: string, value: unknown): void => localStorage.setItem(PREFIX + key, JSON.stringify(value))

/** Ağ gecikmesi taklidi: yükleme durumları gerçek kullanımdaki gibi görünsün. */
const delay = (ms = 250): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms))

const hash = async (text: string): Promise<string> => {
  if (!globalThis.crypto?.subtle) return text.split('').reduce((sum, char) => ((sum * 31) + char.charCodeAt(0)) >>> 0, 7).toString(16)
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('')
}

const newId = (): string => Math.random().toString(36).slice(2, 10) + Date.now().toString(36)

export const createLocalBackend = (): Backend => {
  const listeners = new Set<(user: AppUser | null) => void>()
  const accounts = (): Record<string, LocalAccount> => read('accounts', {})
  const userData = (uid: string): UserData => read(`user:${uid}`, { profile: null, addresses: [], orders: [], cart: null, favorites: [] })
  const updateUser = (uid: string, change: (data: UserData) => void): void => {
    const data = userData(uid)
    change(data)
    write(`user:${uid}`, data)
  }
  const reviews = (): Review[] => read('reviews', [])
  const current = (): AppUser | null => {
    const uid = read<string | null>('session', null)
    const account = Object.values(accounts()).find((entry) => entry.uid === uid)
    return account ? { uid: account.uid, email: account.email, displayName: account.displayName } : null
  }
  const emit = (): void => listeners.forEach((listener) => listener(current()))

  /** İlk açılışta demo hesabı, örnek sipariş ve yorumlar eklenir. */
  const seed = async (): Promise<void> => {
    if (read('seeded', false)) return
    const account: LocalAccount = { ...demoAccount.user, passwordHash: await hash(`${demoAccount.user.email}:${demoAccount.password}`) }
    write('accounts', { ...accounts(), [account.email]: account })
    write(`user:${account.uid}`, demoData.user)
    write('reviews', [...reviews(), ...demoData.reviews])
    write('seeded', true)
  }
  const seeded = seed()

  const requireAccount = (uid: string): void => {
    if (current()?.uid !== uid) throw new BackendError('permission')
  }

  return {
    mode: 'local',
    onAuthChange: (callback) => {
      listeners.add(callback)
      void seeded.then(() => callback(current()))
      return () => listeners.delete(callback)
    },

    signIn: async (email, password) => {
      await seeded
      await delay()
      const account = accounts()[email.trim().toLowerCase()]
      if (!account || account.passwordHash !== await hash(`${account.email}:${password}`)) throw new BackendError('invalid-credentials')
      write('session', account.uid)
      emit()
      return { uid: account.uid, email: account.email, displayName: account.displayName }
    },
    signUp: async (input) => {
      await delay()
      const email = input.email.trim().toLowerCase()
      if (accounts()[email]) throw new BackendError('email-in-use')
      if (input.password.length < 6) throw new BackendError('weak-password')
      const user: AppUser = { uid: newId(), email, displayName: `${input.firstName} ${input.lastName}` }
      write('accounts', { ...accounts(), [email]: { ...user, passwordHash: await hash(`${email}:${input.password}`) } })
      updateUser(user.uid, (data) => {
        data.profile = { firstName: input.firstName, lastName: input.lastName, email, phone: input.phone, createdAt: new Date().toISOString() }
      })
      write('session', user.uid)
      emit()
      return user
    },
    signOut: async () => {
      write('session', null)
      emit()
    },
    // Yerel modda e-posta gönderilemez; arayüz yine aynı mesajı gösterir.
    resetPassword: async () => { await delay() },
    updateDisplayName: async (name) => {
      const user = current()
      if (!user) return
      const all = accounts()
      const account = all[user.email]
      if (account) write('accounts', { ...all, [user.email]: { ...account, displayName: name } })
      emit()
    },

    getProfile: async (uid) => { await delay(); requireAccount(uid); return userData(uid).profile },
    saveProfile: async (uid, profile) => { await delay(); requireAccount(uid); updateUser(uid, (data) => { data.profile = profile }) },

    listAddresses: async (uid) => { await delay(); requireAccount(uid); return userData(uid).addresses },
    saveAddress: async (uid, input, id) => {
      await delay()
      requireAccount(uid)
      const address: Address = { ...input, id: id ?? newId() }
      updateUser(uid, (data) => {
        data.addresses = id ? data.addresses.map((entry) => (entry.id === id ? address : entry)) : [...data.addresses, address]
      })
      return address
    },
    deleteAddress: async (uid, id) => {
      await delay()
      requireAccount(uid)
      updateUser(uid, (data) => { data.addresses = data.addresses.filter((entry) => entry.id !== id) })
    },

    listOrders: async (uid) => { await delay(); requireAccount(uid); return newestFirst(userData(uid).orders) },
    getOrder: async (uid, id) => { await delay(); requireAccount(uid); return userData(uid).orders.find((order) => order.id === id) ?? null },
    createOrder: async (uid, input) => {
      await delay(600)
      requireAccount(uid)
      const order: Order = { ...input, id: newId(), number: orderNumber(), createdAt: new Date().toISOString(), status: 'preparing' }
      updateUser(uid, (data) => { data.orders = [...data.orders, order] })
      return order
    },

    getCart: async (uid) => userData(uid).cart,
    saveCart: async (uid, cart) => updateUser(uid, (data) => { data.cart = cart }),
    getFavorites: async (uid) => userData(uid).favorites,
    saveFavorites: async (uid, ids) => updateUser(uid, (data) => { data.favorites = ids }),

    listProductReviews: async (productId) => { await delay(); return newestFirst(reviews().filter((review) => review.productId === productId)) },
    listUserReviews: async (uid) => { await delay(); return newestFirst(reviews().filter((review) => review.userId === uid)) },
    createReview: async (user, input) => {
      await delay()
      requireAccount(user.uid)
      const review: Review = { ...input, id: newId(), userId: user.uid, userName: shortName(user.displayName), createdAt: new Date().toISOString() }
      write('reviews', [...reviews(), review])
      return review
    },
    deleteReview: async (id) => {
      await delay()
      const user = current()
      const target = reviews().find((review) => review.id === id)
      if (!user || target?.userId !== user.uid) throw new BackendError('permission')
      write('reviews', reviews().filter((review) => review.id !== id))
    },
  }
}
