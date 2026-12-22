import type { MaybeRefOrGetter } from 'vue'

/**
 * Sayfaların veri çekme kalıbı: useAsyncData + 404 yönlendirmesi.
 * API "bulunamadı" derse 404 sayfası açılır; diğer hataları sayfa ErrorState ile gösterir.
 */
export const usePageData = async <T>(key: MaybeRefOrGetter<string>, loader: () => Promise<T>) => {
  const result = await useAsyncData<T>(key, loader)
  const error = result.error.value
  if (error && 'statusCode' in error && error.statusCode === 404) {
    throw createError({ statusCode: 404, statusMessage: 'Sayfa bulunamadı', fatal: true })
  }
  return result
}
