export type ProductBadge = 'new' | 'bestseller'


export interface ProductDetail {
  label: string
  value: string
}

export interface VariantOption {
  id: string
  label: string
  /** BaseIcon adı (öğütme tipi gibi ikonlu seçenekler) */
  icon?: string
  /** Renk seçenekleri için CSS rengi */
  swatch?: string
}

export interface VariantGroup {
  label: string
  options: VariantOption[]
}

export interface Product {
  id: string
  slug: string
  name: string
  brandSlug: string
  brandName: string
  /** En alt kategori, örn. "cekirdek-kahve" */
  categorySlug: string
  /** Üst kategori, örn. "kahve" */
  parentSlug: string
  price: number
  oldPrice: number | null
  images: string[]
  badges: ProductBadge[]
  stock: number
  rating: number
  reviewCount: number
  salesCount: number
  createdAt: string
  variants: VariantGroup | null
  description: string
  details: ProductDetail[]
  /** "Meraklısına" sekmesi */
  story: string
}

export type ProductSort = 'recommended' | 'bestselling' | 'newest' | 'price-asc' | 'price-desc' | 'rating'

export interface ProductQuery {
  category?: string
  brand?: string[]
  minPrice?: number
  maxPrice?: number
  inStock?: boolean
  onSale?: boolean
  badge?: ProductBadge
  q?: string
  ids?: string[]
  sort?: ProductSort
  page?: number
  limit?: number
}
