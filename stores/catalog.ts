import type { ApiResponse, Brand, CategoryNode } from '~/types'

/** Birçok sayfanın kullandığı kategori ağacı ve markalar; oturum boyunca bir kez çekilir. */
export const useCatalogStore = defineStore('catalog', () => {
  const categories = ref<CategoryNode[]>([])
  const brands = ref<Brand[]>([])

  const load = async (): Promise<void> => {
    if (categories.value.length) return
    const api = useApi()
    try {
      const [categoryResponse, brandResponse] = await Promise.all([
        api.get<ApiResponse<CategoryNode[]>>('/categories'),
        api.get<ApiResponse<Brand[]>>('/brands'),
      ])
      categories.value = categoryResponse.data
      brands.value = brandResponse.data
    } catch {
      // Menü yüklenemezse sayfa yine açılır; asıl içerik kendi hata ekranını gösterir.
      categories.value = []
    }
  }

  return { categories, brands, load }
})
