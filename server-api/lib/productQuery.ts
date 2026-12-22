import type { Request } from 'express'
import type { Product, ProductListResponse, ProductSort } from '../../types'
import { paginate } from './http'
import { normalize, readFlag, readList, readNumber, readOneOf, readPaging, readText } from './query'
import { db } from './store'

const sorters: Record<ProductSort, (a: Product, b: Product) => number> = {
  // Önce yeni ve çok satan rozetliler, sonra satış adedi
  recommended: (a, b) => b.badges.length - a.badges.length || b.salesCount - a.salesCount,
  bestselling: (a, b) => b.salesCount - a.salesCount,
  newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount,
}
const sortNames = Object.keys(sorters) as ProductSort[]

const matchesText = (product: Product, query: string): boolean => {
  const haystack = normalize(`${product.name} ${product.brandName} ${product.categorySlug} ${product.description}`)
  return normalize(query).split(/\s+/).every((word) => haystack.includes(word))
}

/** /products ve /search uçlarının ortak filtre, sıralama ve sayfalama mantığı */
export const queryProducts = (req: Request): ProductListResponse<Product> => {
  const category = readText(req, 'category')
  const badge = readText(req, 'badge')
  const q = readText(req, 'q')
  const ids = readList(req, 'ids')
  const brands = readList(req, 'brand')
  const minPrice = readNumber(req, 'minPrice') ?? 0
  const maxPrice = readNumber(req, 'maxPrice') ?? Infinity
  const inStock = readFlag(req, 'inStock')
  const onSale = readFlag(req, 'onSale')
  const sort = readOneOf(req, 'sort', sortNames, 'recommended')
  const { page, limit } = readPaging(req, 12)

  // Facet'ler marka ve fiyat filtresinden önce hesaplanır; yoksa seçilmeyen markalar panelden kaybolur.
  const base = db.products.filter((p) =>
    (!category || p.categorySlug === category || p.parentSlug === category)
    && (!badge || p.badges.some((b) => b === badge))
    && (!ids.length || ids.includes(p.id))
    && (!q || matchesText(p, q)))

  const counts = new Map<string, { slug: string; name: string; count: number }>()
  for (const p of base) {
    const entry = counts.get(p.brandSlug) ?? { slug: p.brandSlug, name: p.brandName, count: 0 }
    entry.count += 1
    counts.set(p.brandSlug, entry)
  }
  const prices = base.map((p) => p.price)

  const filtered = base
    .filter((p) =>
      (!brands.length || brands.includes(p.brandSlug))
      && p.price >= minPrice && p.price <= maxPrice
      && (!inStock || p.stock > 0)
      && (!onSale || p.oldPrice !== null))
    .sort(sorters[sort])

  return {
    ...paginate(filtered, page, limit),
    facets: {
      brands: [...counts.values()].sort((a, b) => a.name.localeCompare(b.name, 'tr')),
      price: { min: prices.length ? Math.min(...prices) : 0, max: prices.length ? Math.max(...prices) : 0 },
    },
  }
}
