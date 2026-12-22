import type { ProductQuery } from '~/types'

type QueryValue = string | number | boolean | undefined

/** ProductQuery'yi URL parametrelerine çevirir; boş ve varsayılan değerler gönderilmez. */
export const toProductParams = (query: ProductQuery): Record<string, QueryValue> => ({
  category: query.category,
  brand: query.brand?.join(',') || undefined,
  ids: query.ids?.join(',') || undefined,
  minPrice: query.minPrice,
  maxPrice: query.maxPrice,
  inStock: query.inStock || undefined,
  onSale: query.onSale || undefined,
  badge: query.badge,
  q: query.q,
  sort: query.sort,
  page: query.page,
  limit: query.limit,
})

/** Express API istemcisi. Bileşenler adresi bilmez, yalnızca yolu verir. */
export const useApi = () => {
  const { public: { apiBase } } = useRuntimeConfig()
  const get = <T>(path: string, query: Record<string, QueryValue> = {}): Promise<T> =>
    $fetch<T>(path, { baseURL: apiBase, query, retry: 1 }) as Promise<T>
  return { get }
}
