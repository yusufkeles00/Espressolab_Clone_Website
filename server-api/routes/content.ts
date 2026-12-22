import { Router } from 'express'
import type { ApiResponse, Banner, BannerPlacement, BlogPost, Campaign, CoffeeEvent, MenuItem, PaginatedResponse, Store, StoreListing } from '../../types'
import { notFound, paginate } from '../lib/http'
import { normalize, readOneOf, readPaging, readText } from '../lib/query'
import { db } from '../lib/store'

export const contentRouter = Router()

const unique = (values: string[]): string[] => [...new Set(values)].sort((a, b) => a.localeCompare(b, 'tr'))

contentRouter.get('/banners', (req, res) => {
  const placement = readOneOf<BannerPlacement>(req, 'placement', ['home', 'shop'], 'shop')
  const body: ApiResponse<Banner[]> = { data: db.banners.filter((b) => b.placement === placement) }
  res.json(body)
})

contentRouter.get('/campaigns', (_req, res) => {
  const body: ApiResponse<Campaign[]> = { data: db.campaigns }
  res.json(body)
})

contentRouter.get('/campaigns/:slug', (req, res) => {
  const campaign = db.campaigns.find((c) => c.slug === req.params.slug)
  if (!campaign) throw notFound('Kampanya')
  const body: ApiResponse<Campaign> = { data: campaign }
  res.json(body)
})

// GET /api/blog?tag=&sort=newest|oldest&page=&limit=
contentRouter.get('/blog', (req, res) => {
  const tag = readText(req, 'tag')
  const sort = readOneOf(req, 'sort', ['newest', 'oldest'] as const, 'newest')
  const { page, limit } = readPaging(req, 6)
  const direction = sort === 'newest' ? -1 : 1
  const posts = db.blog
    .filter((post) => !tag || post.tag === tag)
    .sort((a, b) => direction * a.publishedAt.localeCompare(b.publishedAt))
  const body: PaginatedResponse<BlogPost> = paginate(posts, page, limit)
  res.json(body)
})

contentRouter.get('/blog/:slug', (req, res) => {
  const post = db.blog.find((p) => p.slug === req.params.slug)
  if (!post) throw notFound('Yazı')
  const body: ApiResponse<BlogPost> = { data: post }
  res.json(body)
})

// GET /api/stores?country=&city=&district=&q=
contentRouter.get('/stores', (req, res) => {
  const country = readText(req, 'country')
  const city = readText(req, 'city')
  const district = readText(req, 'district')
  const q = normalize(readText(req, 'q') ?? '')
  const body: ApiResponse<StoreListing> = {
    data: {
      stores: db.stores.filter((s) =>
        (!country || s.country === country)
        && (!city || s.city === city)
        && (!district || s.district === district)
        && (!q || normalize(`${s.name} ${s.address}`).includes(q))),
      // Açılır menüler için ülke > il > ilçe ağacı; filtreden etkilenmez
      countries: unique(db.stores.map((s) => s.country)).map((countryName) => ({
        name: countryName,
        cities: unique(db.stores.filter((s) => s.country === countryName).map((s) => s.city)).map((cityName) => ({
          name: cityName,
          districts: unique(db.stores.filter((s) => s.city === cityName).map((s) => s.district)),
        })),
      })),
    },
  }
  res.json(body)
})

contentRouter.get('/stores/:slug', (req, res) => {
  const store = db.stores.find((s) => s.slug === req.params.slug)
  if (!store) throw notFound('Mağaza')
  const body: ApiResponse<Store> = { data: store }
  res.json(body)
})

contentRouter.get('/menu', (_req, res) => {
  const body: ApiResponse<MenuItem[]> = { data: db.menu }
  res.json(body)
})

contentRouter.get('/events', (_req, res) => {
  const body: ApiResponse<CoffeeEvent[]> = { data: db.events }
  res.json(body)
})

contentRouter.get('/events/:slug', (req, res) => {
  const event = db.events.find((e) => e.slug === req.params.slug)
  if (!event) throw notFound('Etkinlik')
  const body: ApiResponse<CoffeeEvent> = { data: event }
  res.json(body)
})
