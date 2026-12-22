export const useFavoritesStore = defineStore('favorites', () => {
  const ids = ref<string[]>([])
  const count = computed(() => ids.value.length)

  const has = (productId: string): boolean => ids.value.includes(productId)
  /** Eklendiyse true, çıkarıldıysa false döner. */
  const toggle = (productId: string): boolean => {
    const exists = has(productId)
    ids.value = exists ? ids.value.filter((id) => id !== productId) : [...ids.value, productId]
    return !exists
  }
  const restore = (saved: string[] | null): void => { if (saved) ids.value = saved }

  return { ids, count, has, toggle, restore }
})
