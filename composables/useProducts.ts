import type { LocationQuery } from 'vue-router'
import type { Product, ProductListResponse, ProductQuery, ProductSort } from '~/types'

export const sortOptions: { value: ProductSort; label: string }[] = [
  { value: 'price-asc', label: 'Artan fiyata göre' },
  { value: 'price-desc', label: 'Azalan fiyata göre' },
  { value: 'bestselling', label: 'En çok satanlar' },
  { value: 'newest', label: 'Yeni ürünler' },
]

const text = (query: LocationQuery, name: string): string | undefined => {
  const value = query[name]
  return typeof value === 'string' && value ? value : undefined
}
const positive = (value: string | undefined): number | undefined => {
  const parsed = Number(value)
  return value && Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined
}

/**
 * Ürün listeleme sayfalarının ortak mantığı.
 * Filtreler URL'de tutulur: sayfa yenilenince, paylaşılınca ve geri tuşunda korunur.
 */
export const useProducts = async (base: () => ProductQuery, path: () => '/products' | '/search' = () => '/products') => {
  const route = useRoute()
  const router = useRouter()
  const api = useApi()

  const query = computed<ProductQuery>(() => ({
    limit: 12,
    brand: text(route.query, 'marka')?.split(','),
    minPrice: positive(text(route.query, 'min')),
    maxPrice: positive(text(route.query, 'max')),
    inStock: text(route.query, 'stok') === '1',
    onSale: text(route.query, 'indirim') === '1',
    sort: sortOptions.find((o) => o.value === text(route.query, 'sirala'))?.value ?? 'recommended',
    page: Math.max(1, Math.floor(positive(text(route.query, 'sayfa')) ?? 1)),
    ...base(),
  }))

  const update = (patch: Partial<ProductQuery>): void => {
    // Sayfa numarası dışındaki her değişiklik ilk sayfaya döner.
    const next = { ...query.value, page: 1, ...patch }
    void router.push({
      query: {
        ...(text(route.query, 'q') ? { q: text(route.query, 'q') } : {}),
        ...(next.brand?.length && !base().brand ? { marka: next.brand.join(',') } : {}),
        ...(next.minPrice ? { min: String(next.minPrice) } : {}),
        ...(next.maxPrice ? { max: String(next.maxPrice) } : {}),
        ...(next.inStock ? { stok: '1' } : {}),
        ...(next.onSale ? { indirim: '1' } : {}),
        ...(next.sort && next.sort !== 'recommended' ? { sirala: next.sort } : {}),
        ...(next.page > 1 ? { sayfa: String(next.page) } : {}),
      },
    })
  }
  const clear = (): void => update({ brand: undefined, minPrice: undefined, maxPrice: undefined, inStock: false, onSale: false })

  const { data, status, error, refresh } = await usePageData(
    () => `products:${path()}:${JSON.stringify(query.value)}`,
    () => api.get<ProductListResponse<Product>>(path(), toProductParams(query.value)),
  )

  return { query, update, clear, result: data, pending: computed(() => status.value === 'pending'), error, refresh }
}
