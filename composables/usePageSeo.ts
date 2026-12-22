interface PageSeo {
  title: string
  description: string
  image?: string
}

/** Başlık, açıklama ve Open Graph etiketlerini tek yerden kurar. */
export const usePageSeo = (seo: () => PageSeo): void => {
  const title = () => `${seo().title} | ${SITE_NAME}`
  useSeoMeta({
    title,
    description: () => seo().description,
    ogTitle: title,
    ogDescription: () => seo().description,
    ogType: 'website',
    ogLocale: 'tr_TR',
    ogSiteName: SITE_NAME,
    ogImage: () => seo().image ?? '/images/photos/machine.jpg',
  })
}
