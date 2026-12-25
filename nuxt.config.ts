// Render modu kararlarının gerekçesi README.md içindeki tabloda.
export default defineNuxtConfig({
  compatibilityDate: '2026-07-01',
  devtools: { enabled: true },
  modules: ['@pinia/nuxt'],

  // Atomic Design klasörleri; bileşen adı dosya adıyla aynıdır (önek eklenmez).
  components: [
    { path: '~/components/atoms', pathPrefix: false },
    { path: '~/components/molecules', pathPrefix: false },
    { path: '~/components/organisms', pathPrefix: false },
  ],

  css: [
    '@fontsource/inter/400.css',
    '@fontsource/inter/500.css',
    '@fontsource/inter/600.css',
    '@fontsource/inter/700.css',
    '@fontsource/bebas-neue/400.css',
    'leaflet/dist/leaflet.css',
    '~/assets/css/tokens.css',
    '~/assets/css/base.css',
  ],

  app: {
    head: {
      htmlAttrs: { lang: 'tr' },
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
      // Eğitim projesi: arama motorları tarafından dizine eklenmesin.
      meta: [{ name: 'robots', content: 'noindex, nofollow' }],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },

  runtimeConfig: {
    public: {
      apiBase: 'http://localhost:3001/api',
      firebaseApiKey: '',
      firebaseAuthDomain: '',
      firebaseProjectId: '',
      firebaseAppId: '',
    },
  },

  routeRules: {
    // SSR: SEO gerekir, içerik sık değişir
    '/': { ssr: true },
    '/alisveris': { ssr: true },
    // Kategori (-c), ürün (-e), marka, arama ve liste sayfaları
    '/alisveris/**': { ssr: true },
    '/kurumsal/kampanyalar/**': { ssr: true },
    '/kurumsal/blog': { ssr: true },
    '/blog/**': { ssr: true },
    '/kurumsal/magazalar/**': { ssr: true },
    '/kurumsal/menu': { ssr: true },
    '/kurumsal/alerjen-tablosu': { ssr: true },
    '/kurumsal/etkinlikler/**': { ssr: true },

    // SSG: içerik nadiren değişir, HTML build sırasında üretilir
    '/kurumsal/kahve-ve-biz': { prerender: true },
    '/kurumsal/surdurulebilirlik': { prerender: true },
    '/kurumsal/franchising': { prerender: true },
    '/kurumsal/destek': { prerender: true },
    '/kurumsal/iletisim': { prerender: true },
    '/kurumsal/kariyer': { prerender: true },
    '/kurumsal/kulup': { prerender: true },
    '/kurumsal/bilgi-guvenligi': { prerender: true },
    '/alisveris/kullanici-sozlesmesi': { prerender: true },
    '/alisveris/mesafeli-satis-sozlesmesi': { prerender: true },
    '/alisveris/on-bilgilendirme-formu': { prerender: true },
    '/alisveris/iptal-ve-iade-sartlari': { prerender: true },
    '/alisveris/kvkk': { prerender: true },
    '/cerez-politikasi': { prerender: true },
    '/cerez-aydinlatma-metni': { prerender: true },

    // CSR: kullanıcıya özel içerik, SEO gerekmez
    '/alisveris/sepetim': { ssr: false },
    '/odeme/**': { ssr: false },
    '/hesabim': { ssr: false },
    '/hesabim/**': { ssr: false },
    '/giris-yap': { ssr: false },
    '/kayit-ol': { ssr: false },
    '/sifre-sifirla': { ssr: false },
  },

  nitro: {
    // Yalnızca yukarıda prerender: true olan sayfalar statik üretilsin.
    prerender: { crawlLinks: false },
  },

  typescript: { strict: true },
})
