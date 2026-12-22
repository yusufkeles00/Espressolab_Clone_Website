import { Router } from 'express'
import type { ApiResponse, Brand, Category, CategoryDetail, CategoryNode, Product, ProductListResponse, Suggestion } from '../../types'
import { badRequest, notFound } from '../lib/http'
import { queryProducts } from '../lib/productQuery'
import { normalize, readText } from '../lib/query'
import { db } from '../lib/store'

export const catalogRouter = Router()

// GET /api/products?category=&brand=a,b&minPrice=&maxPrice=&inStock=&onSale=&badge=&ids=&sort=&page=&limit=
catalogRouter.get('/products', (req, res) => {
  const body: ProductListResponse<Product> = queryProducts(req)
  res.json(body)
})

catalogRouter.get('/products/:slug', (req, res) => {
  const product = db.products.find((p) => p.slug === req.params.slug)
  if (!product) throw notFound('Ürün')
  const body: ApiResponse<Product> = { data: product }
  res.json(body)
})

// Aynı alt kategoriden başlar, yetmezse üst kategoriyle tamamlar.
catalogRouter.get('/products/:slug/similar', (req, res) => {
  const product = db.products.find((p) => p.slug === req.params.slug)
  if (!product) throw notFound('Ürün')
  const others = db.products.filter((p) => p.id !== product.id && p.parentSlug === product.parentSlug)
  const score = (p: Product): number => (p.categorySlug === product.categorySlug ? 10_000 : 0) + p.salesCount
  const body: ApiResponse<Product[]> = { data: others.sort((a, b) => score(b) - score(a)).slice(0, 8) }
  res.json(body)
})

// Üst kategoriler ve altlarındaki kategoriler (menü ağacı)
catalogRouter.get('/categories', (_req, res) => {
  const body: ApiResponse<CategoryNode[]> = {
    data: db.categories
      .filter((c) => c.parentSlug === null)
      .map((c) => ({ ...c, children: db.categories.filter((child) => child.parentSlug === c.slug) })),
  }
  res.json(body)
})

catalogRouter.get('/categories/:slug', (req, res) => {
  const category = db.categories.find((c) => c.slug === req.params.slug)
  if (!category) throw notFound('Kategori')
  const parent: Category | null = db.categories.find((c) => c.slug === category.parentSlug) ?? null
  const body: ApiResponse<CategoryDetail> = {
    data: { ...category, parent, children: db.categories.filter((c) => c.parentSlug === category.slug) },
  }
  res.json(body)
})

catalogRouter.get('/brands', (_req, res) => {
  const body: ApiResponse<Brand[]> = { data: db.brands }
  res.json(body)
})

catalogRouter.get('/brands/:slug', (req, res) => {
  const brand = db.brands.find((b) => b.slug === req.params.slug)
  if (!brand) throw notFound('Marka')
  const body: ApiResponse<Brand> = { data: brand }
  res.json(body)
})

// GET /api/search?q=kahve&sort=&page=&limit=  (ürün filtreleri burada da çalışır)
catalogRouter.get('/search', (req, res) => {
  if (!readText(req, 'q')) throw badRequest('"q" parametresi zorunlu.')
  const body: ProductListResponse<Product> = queryProducts(req)
  res.json(body)
})

catalogRouter.get('/search/suggestions', (req, res) => {
  const q = readText(req, 'q') ?? ''
  const query = normalize(q)
  const data: Suggestion[] = query.length < 2 ? [] : [
    ...db.categories.filter((c) => normalize(c.name).includes(query)).slice(0, 2)
      .map((c): Suggestion => ({ type: 'category', label: c.name, slug: c.slug })),
    ...db.brands.filter((b) => normalize(b.name).includes(query)).slice(0, 2)
      .map((b): Suggestion => ({ type: 'brand', label: b.name, slug: b.slug })),
    ...db.products.filter((p) => normalize(p.name).includes(query)).sort((a, b) => b.salesCount - a.salesCount).slice(0, 5)
      .map((p): Suggestion => ({ type: 'product', label: p.name, slug: p.slug, image: p.images[0] })),
  ]
  const body: ApiResponse<Suggestion[]> = { data }
  res.json(body)
})
