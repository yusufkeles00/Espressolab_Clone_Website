/** Adres kalıpları hedef sitedekiyle aynıdır: kategori "-c", ürün "-e" ile biter. */
export const categoryPath = (slug: string): string => `/alisveris/${slug}-c`
export const productPath = (slug: string): string => `/alisveris/${slug}-e`
export const brandPath = (slug: string): string => `/alisveris/marka/${slug}`

/** Giriş sonrası dönülecek adres; yalnızca site içi yollar kabul edilir. */
export const safeRedirect = (value: unknown, fallback = '/hesabim'): string =>
  typeof value === 'string' && value.startsWith('/') && !value.startsWith('//') ? value : fallback
