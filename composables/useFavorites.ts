import type { Product } from '~/types'

export const useFavorites = () => {
  const favorites = useFavoritesStore()
  const toast = useToast()

  const toggle = (product: Product): void => {
    const added = favorites.toggle(product.id)
    toast.info(added ? 'Favorilerine eklendi.' : 'Favorilerinden çıkarıldı.')
  }

  return { favorites, toggle }
}
