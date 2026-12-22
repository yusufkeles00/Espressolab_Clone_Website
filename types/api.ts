export interface PageMeta {
  page: number
  limit: number
  total: number
  totalPages: number
}

export interface PriceRange {
  min: number
  max: number
}

/** Tek kaynak veya sayfalanmamış liste dönen uçların zarfı */
export interface ApiResponse<T> {
  data: T
}

/** Sayfalanmış liste dönen uçların zarfı */
export interface PaginatedResponse<T> {
  data: T[]
  meta: PageMeta
}

/** Ürün listesi, filtre panelini doldurmak için ek bilgi taşır */
export interface ProductListResponse<T> extends PaginatedResponse<T> {
  facets: {
    brands: { slug: string; name: string; count: number }[]
    price: PriceRange
  }
}

export type ApiErrorCode = 'BAD_REQUEST' | 'NOT_FOUND' | 'INTERNAL_ERROR'

export interface ApiErrorBody {
  error: {
    code: ApiErrorCode
    message: string
  }
}
