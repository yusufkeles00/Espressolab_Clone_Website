/** Adres kalıpları hedef sitedekiyle aynıdır: kategori "-c", ürün "-e" ile biter. */
export const categoryPath = (slug: string): string => `/alisveris/${slug}-c`
export const productPath = (slug: string): string => `/alisveris/${slug}-e`
export const brandPath = (slug: string): string => `/alisveris/marka/${slug}`
