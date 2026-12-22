import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { Banner, BlogPost, Brand, Campaign, Category, CoffeeEvent, MenuItem, Product, Store } from '../../types'

const dataDir = resolve(dirname(fileURLToPath(import.meta.url)), '../data')

// JSON.parse'ın sonucu tipsizdir; dosyaları seed betiği aynı tiplerle yazdığı için burada bir kez tiplenir.
const load = <T>(name: string): T[] => JSON.parse(readFileSync(resolve(dataDir, `${name}.json`), 'utf8')) as T[]

/** Veriler sunucu açılırken bir kez okunur ve bellekte tutulur. */
export const db = {
  products: load<Product>('products'),
  categories: load<Category>('categories'),
  brands: load<Brand>('brands'),
  banners: load<Banner>('banners'),
  campaigns: load<Campaign>('campaigns'),
  blog: load<BlogPost>('blog'),
  stores: load<Store>('stores'),
  menu: load<MenuItem>('menu'),
  events: load<CoffeeEvent>('events'),
}
