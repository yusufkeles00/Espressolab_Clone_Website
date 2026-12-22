export type BannerPlacement = 'home' | 'shop'

export interface Banner {
  id: string
  placement: BannerPlacement
  eyebrow: string
  title: string
  note: string
  couponCode: string | null
  image: string
  background: string
  accent: string
  to: string
}

export interface Campaign {
  slug: string
  title: string
  summary: string
  body: string[]
  image: string
  startsAt: string
  endsAt: string
  couponCode: string | null
}

export interface ArticleSection {
  heading: string | null
  paragraphs: string[]
}

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  sections: ArticleSection[]
  image: string
  publishedAt: string
  readingMinutes: number
  tag: string
}

export interface StoreHours {
  opens: string
  closes: string
}

export interface Store {
  slug: string
  name: string
  country: string
  city: string
  district: string
  address: string
  /** Pazartesiden pazara yedi gün */
  hours: StoreHours[]
  lat: number
  lng: number
  features: string[]
  delivery: string[]
}

export interface StoreListing {
  stores: Store[]
  countries: { name: string; cities: { name: string; districts: string[] }[] }[]
}

export type MenuGroup = 'sicak' | 'soguk' | 'tuzlu' | 'tatli' | 'cheesecake'

export interface MenuItem {
  id: string
  group: MenuGroup
  name: string
  description: string
  image: string
  allergens: string[]
  /** Eser miktarda bulunabilecek alerjenler */
  traces: string[]
}

export interface CoffeeEvent {
  slug: string
  title: string
  summary: string
  body: string[]
  image: string
  date: string
  durationMinutes: number
  storeName: string
  capacity: number
  price: number
}

export interface FaqItem {
  category: string
  question: string
  answer: string
}

export interface LegalSection {
  heading: string
  paragraphs: string[]
}

export interface LegalDocument {
  title: string
  description: string
  updatedAt: string
  sections: LegalSection[]
}
