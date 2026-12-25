import type { SignUpInput } from '~/types'

/** Giriş, kayıt ve çıkış akışları. Hata mesajları Türkçe döner, sayfalar yalnızca gösterir. */
export const useAuth = () => {
  const auth = useAuthStore()
  const toast = useToast()

  /** Başarılıysa null, değilse kullanıcıya gösterilecek mesaj döner. */
  const attempt = async (task: () => Promise<unknown>): Promise<string | null> => {
    try {
      await task()
      return null
    } catch (error) {
      return errorMessage(error)
    }
  }

  const signIn = (email: string, password: string) => attempt(async () => {
    const user = await useBackend().signIn(email.trim(), password)
    auth.setUser(user)
    toast.success(`Hoş geldin ${auth.firstName}.`)
  })

  const signUp = (input: SignUpInput) => attempt(async () => {
    // onAuthChange adı henüz kaydedilmeden tetiklenebilir; dönen kullanıcıyla güncellenir.
    auth.setUser(await useBackend().signUp(input))
    toast.success('Hesabın oluşturuldu.')
  })

  const resetPassword = (email: string) => attempt(() => useBackend().resetPassword(email.trim()))

  const signOut = async (): Promise<void> => {
    await useBackend().signOut()
    auth.setUser(null)
    // Sepet ve favoriler hesapta kaldığı için bu cihazdan temizlenir.
    useCartStore().clear()
    useFavoritesStore().restore([])
    toast.info('Çıkış yapıldı.')
    await navigateTo('/alisveris')
  }

  return { auth, signIn, signUp, resetPassword, signOut }
}
