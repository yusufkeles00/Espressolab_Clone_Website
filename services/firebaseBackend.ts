import { FirebaseError, getApps, initializeApp } from 'firebase/app'
import {
  createUserWithEmailAndPassword, getAuth, onAuthStateChanged, sendPasswordResetEmail,
  signInWithEmailAndPassword, signOut, updateProfile, type User,
} from 'firebase/auth'
import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, getFirestore, query, setDoc, where } from 'firebase/firestore'
import type { Address, AppUser, Order, Review, SavedCart, UserProfile } from '~/types'
import { BackendError, newestFirst, orderNumber, type Backend, type BackendErrorCode } from './backend'

export interface FirebaseSettings {
  apiKey: string
  authDomain: string
  projectId: string
  appId: string
}

/*
 * Koleksiyonlar (kurallar: firestore.rules)
 *   users/{uid}               profil
 *   users/{uid}/addresses     adresler
 *   users/{uid}/orders        siparişler
 *   carts/{uid}               kayıtlı sepet
 *   favorites/{uid}           favori ürün kimlikleri
 *   reviews/{id}              ürün yorumları (herkes okur, sahibi yazar)
 */

const errorCodes: Partial<Record<string, BackendErrorCode>> = {
  'auth/invalid-credential': 'invalid-credentials',
  'auth/wrong-password': 'invalid-credentials',
  'auth/user-not-found': 'invalid-credentials',
  'auth/invalid-email': 'invalid-credentials',
  'auth/email-already-in-use': 'email-in-use',
  'auth/weak-password': 'weak-password',
  'auth/password-does-not-meet-requirements': 'weak-password',
  'auth/too-many-requests': 'too-many-requests',
  'auth/network-request-failed': 'network',
  'auth/operation-not-allowed': 'provider-disabled',
  'auth/configuration-not-found': 'provider-disabled',
  'auth/admin-restricted-operation': 'provider-disabled',
  'auth/invalid-api-key': 'bad-config',
  'auth/api-key-not-valid.-please-pass-a-valid-api-key.': 'bad-config',
  'auth/unauthorized-domain': 'bad-config',
  'auth/app-not-authorized': 'bad-config',
  'auth/invalid-app-id': 'bad-config',
  'failed-precondition': 'no-database',
  'permission-denied': 'permission',
  'unavailable': 'network',
  'not-found': 'not-found',
}

/** Firestore veritabanı oluşturulmamışsa istekler hata vermeden bekler; bu süreden sonra kesilir. */
const TIMEOUT_MS = 15_000

/** Firebase hatasını uygulamanın kendi hata koduna çevirir. Asıl kod mesajda saklanır ve konsola yazılır. */
const translate = async <T>(task: () => Promise<T>): Promise<T> => {
  let timer: ReturnType<typeof setTimeout> | undefined
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new BackendError('timeout', 'Firebase 15 saniye içinde yanıt vermedi')), TIMEOUT_MS)
  })
  try {
    return await Promise.race([task(), timeout])
  } catch (error) {
    console.error('[Firebase]', error)
    if (error instanceof BackendError) throw error
    if (error instanceof FirebaseError) {
      // "Database '(default)' not found" hatası not-found koduyla gelir.
      const missingDatabase = error.code === 'not-found' && /database/i.test(error.message)
      throw new BackendError(missingDatabase ? 'no-database' : errorCodes[error.code] ?? 'unknown', error.code)
    }
    throw new BackendError('unknown', error instanceof Error ? error.message : String(error))
  } finally {
    clearTimeout(timer)
  }
}

/** Firestore undefined değer kabul etmez; JSON üzerinden geçirince bu alanlar düşer. */
const clean = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T

const toUser = (user: User): AppUser => ({ uid: user.uid, email: user.email ?? '', displayName: user.displayName ?? '' })

export const createFirebaseBackend = (settings: FirebaseSettings): Backend => {
  const app = getApps()[0] ?? initializeApp(settings)
  const auth = getAuth(app)
  const db = getFirestore(app)

  const list = async <T>(path: string, ...segments: string[]): Promise<T[]> => {
    const snapshot = await getDocs(collection(db, path, ...segments))
    return snapshot.docs.map((entry) => ({ ...entry.data(), id: entry.id }) as T)
  }

  return {
    mode: 'firebase',
    onAuthChange: (callback) => onAuthStateChanged(auth, (user) => callback(user ? toUser(user) : null)),

    signIn: (email, password) => translate(async () => toUser((await signInWithEmailAndPassword(auth, email, password)).user)),
    signUp: (input) => translate(async () => {
      const { user } = await createUserWithEmailAndPassword(auth, input.email, input.password)
      const displayName = `${input.firstName} ${input.lastName}`
      await updateProfile(user, { displayName })
      const profile: UserProfile = { firstName: input.firstName, lastName: input.lastName, email: input.email, phone: input.phone, createdAt: new Date().toISOString() }
      // Hesap bu noktada açılmıştır. Profil yazılamazsa (örn. Firestore henüz yoksa) kayıt yine
      // tamamlanır; Profilim sayfası adı oturumdan doldurur ve asıl hata orada görünür.
      void setDoc(doc(db, 'users', user.uid), profile).catch((error: unknown) => console.warn('[Firebase] Profil kaydedilemedi', error))
      return { ...toUser(user), displayName }
    }),
    signOut: () => translate(() => signOut(auth)),
    resetPassword: (email) => translate(() => sendPasswordResetEmail(auth, email)),
    updateDisplayName: (name) => translate(async () => {
      if (auth.currentUser) await updateProfile(auth.currentUser, { displayName: name })
    }),

    getProfile: (uid) => translate(async () => {
      const snapshot = await getDoc(doc(db, 'users', uid))
      return snapshot.exists() ? snapshot.data() as UserProfile : null
    }),
    saveProfile: (uid, profile) => translate(() => setDoc(doc(db, 'users', uid), clean(profile), { merge: true })),

    listAddresses: (uid) => translate(() => list<Address>('users', uid, 'addresses')),
    saveAddress: (uid, input, id) => translate(async () => {
      if (id) {
        await setDoc(doc(db, 'users', uid, 'addresses', id), clean(input))
        return { ...input, id }
      }
      const created = await addDoc(collection(db, 'users', uid, 'addresses'), clean(input))
      return { ...input, id: created.id }
    }),
    deleteAddress: (uid, id) => translate(() => deleteDoc(doc(db, 'users', uid, 'addresses', id))),

    listOrders: (uid) => translate(async () => newestFirst(await list<Order>('users', uid, 'orders'))),
    getOrder: (uid, id) => translate(async () => {
      const snapshot = await getDoc(doc(db, 'users', uid, 'orders', id))
      return snapshot.exists() ? { ...snapshot.data(), id: snapshot.id } as Order : null
    }),
    createOrder: (uid, input) => translate(async () => {
      const data: Omit<Order, 'id'> = { ...input, number: orderNumber(), createdAt: new Date().toISOString(), status: 'preparing' }
      const created = await addDoc(collection(db, 'users', uid, 'orders'), clean(data))
      return { ...data, id: created.id }
    }),

    getCart: (uid) => translate(async () => {
      const snapshot = await getDoc(doc(db, 'carts', uid))
      return snapshot.exists() ? snapshot.data() as SavedCart : null
    }),
    saveCart: (uid, cart) => translate(() => setDoc(doc(db, 'carts', uid), clean(cart))),
    getFavorites: (uid) => translate(async () => {
      const snapshot = await getDoc(doc(db, 'favorites', uid))
      const ids: unknown = snapshot.data()?.ids
      return Array.isArray(ids) ? ids.filter((id): id is string => typeof id === 'string') : []
    }),
    saveFavorites: (uid, ids) => translate(() => setDoc(doc(db, 'favorites', uid), { ids })),

    // Sıralama istemcide yapılır; böylece Firestore'da bileşik dizin oluşturmak gerekmez.
    listProductReviews: (productId) => translate(async () => {
      const snapshot = await getDocs(query(collection(db, 'reviews'), where('productId', '==', productId)))
      return newestFirst(snapshot.docs.map((entry) => ({ ...entry.data(), id: entry.id }) as Review))
    }),
    listUserReviews: (uid) => translate(async () => {
      const snapshot = await getDocs(query(collection(db, 'reviews'), where('userId', '==', uid)))
      return newestFirst(snapshot.docs.map((entry) => ({ ...entry.data(), id: entry.id }) as Review))
    }),
    createReview: (user, input) => translate(async () => {
      const data: Omit<Review, 'id'> = { ...input, userId: user.uid, userName: shortName(user.displayName), createdAt: new Date().toISOString() }
      const created = await addDoc(collection(db, 'reviews'), data)
      return { ...data, id: created.id }
    }),
    deleteReview: (id) => translate(() => deleteDoc(doc(db, 'reviews', id))),
  }
}

/** Yorumlarda soyadının yalnızca baş harfi görünür: "Yusuf K." */
export const shortName = (fullName: string): string => {
  const [first = 'Misafir', ...rest] = fullName.trim().split(/\s+/)
  const last = rest.at(-1)
  return last ? `${first} ${last.charAt(0).toLocaleUpperCase('tr')}.` : first
}
