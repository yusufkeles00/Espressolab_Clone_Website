export interface Category {
  slug: string
  name: string
  parentSlug: string | null
  image: string
  description: string
  productCount: number
}

export interface CategoryNode extends Category {
  children: Category[]
}

export interface CategoryDetail extends Category {
  parent: Category | null
  children: Category[]
}

export interface Brand {
  slug: string
  name: string
  tagline: string
  description: string
  color: string
  foundedYear: number
  productCount: number
}

export interface Suggestion {
  type: 'product' | 'category' | 'brand'
  label: string
  slug: string
  image?: string
}
