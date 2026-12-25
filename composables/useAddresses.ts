import type { Address, AddressInput } from '~/types'

/** Hesaptaki adresler: liste, ekleme/düzenleme penceresi ve silme. Hesabım ve ödeme sayfası ortak kullanır. */
export const useAddresses = () => {
  const auth = useAuthStore()
  const toast = useToast()
  const uid = (): string => auth.user?.uid ?? ''

  const { data, status, error, refresh } = useAsyncData('addresses', () => useBackend().listAddresses(uid()), { server: false, default: () => [] as Address[] })
  const addresses = computed(() => data.value ?? [])

  const editing = ref<Address | null>(null)
  const isModalOpen = ref(false)
  const isSaving = ref(false)

  const openNew = (): void => {
    editing.value = null
    isModalOpen.value = true
  }
  const openEdit = (address: Address): void => {
    editing.value = address
    isModalOpen.value = true
  }

  /** Kaydedilen adresi döndürür; hata olursa null */
  const save = async (input: AddressInput): Promise<Address | null> => {
    isSaving.value = true
    try {
      const saved = await useBackend().saveAddress(uid(), input, editing.value?.id)
      await refresh()
      isModalOpen.value = false
      toast.success(editing.value ? 'Adres güncellendi.' : 'Adres eklendi.')
      return saved
    } catch (failure) {
      toast.error(errorMessage(failure))
      return null
    } finally {
      isSaving.value = false
    }
  }

  const remove = async (address: Address): Promise<void> => {
    try {
      await useBackend().deleteAddress(uid(), address.id)
      await refresh()
      toast.info('Adres silindi.')
    } catch (failure) {
      toast.error(errorMessage(failure))
    }
  }

  return { addresses, status, error, refresh, editing, isModalOpen, isSaving, openNew, openEdit, save, remove }
}
