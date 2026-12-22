<script setup lang="ts">
import type { ApiResponse, Banner, BlogPost, PaginatedResponse, Product, ProductListResponse } from '~/types'

const api = useApi()
const { data, error, refresh } = await usePageData('home', async () => {
  const [banners, products, posts] = await Promise.all([
    api.get<ApiResponse<Banner[]>>('/banners', { placement: 'home' }),
    api.get<ProductListResponse<Product>>('/products', { badge: 'bestseller', limit: 9 }),
    api.get<PaginatedResponse<BlogPost>>('/blog', { limit: 2 }),
  ])
  return { banners: banners.data, products: products.data, posts: posts.data }
})

const photo = (name: string): string => `/images/photos/${name}.jpg`
const stories = [
  { id: 'hikaye', label: 'Hikâyemiz', image: photo('hands'), text: 'Küçük bir kavurma makinesi ve uzun bir masayla yola çıktık. Hedefimiz iyi kahveyi herkes için anlaşılır kılmaktı: nereden geldiğini, nasıl kavrulduğunu ve evde nasıl demleneceğini açıkça anlatmak. Bugün ürettiğimiz her partiyi önce kendimiz tadıyor, beğenmediğimizi paketlemiyoruz. Masamız büyüdü, tarif aynı kaldı: taze çekirdek, sabırlı kavurma ve soru sormaktan çekinmeyen misafirler.' },
  { id: 'koken', label: 'Köken', image: photo('harvest'), text: 'Çekirdeğin hangi bölgeden, hangi yükseklikten ve hangi hasattan geldiğini bilmek, fincandaki tadı anlamanın ilk adımı. Bu yüzden her pakette çiftliğin veya birliğin adını yazıyoruz. Aynı ülkeden gelen iki kahvenin neden farklı olduğunu merak ediyorsan cevabı çoğu zaman toprakta, bazen de kurutma yönteminde bulursun.' },
  { id: 'mekan', label: 'Mekânlarımız', image: photo('shop4'), text: 'Çalışmak, okumak ya da yalnızca oturmak için uzun kalabileceğin masalar kurduk. Mağazalarımızda priz de var, sessiz köşe de. Kimi şubede kavurma makinesini çalışırken izler, kimisinde atölyeye katılırsın. Acele etmene gerek yok; bardağın boşalınca kimse seni kaldırmaz.' },
]
const storeSlides = [
  { image: photo('shop2'), name: 'Demhane Kavurma Evi Merter' },
  { image: photo('shop3'), name: 'Demhane Kadıköy Rıhtım' },
  { image: photo('shop6'), name: 'Demhane Beşiktaş Çarşı' },
  { image: photo('shop4'), name: 'Demhane Alsancak' },
  { image: photo('shop1'), name: 'Demhane Kızılay' },
]

usePageSeo(() => ({ title: 'Topraktan fincana', description: 'Taze kavrulmuş kahveler, demleme ekipmanları ve sana yakın mağazalar.', image: photo('harvest') }))
</script>

<template>
  <div>
    <h1 class="sr-only">{{ SITE_NAME }}: kahve, mağazalar ve online alışveriş</h1>
    <StatusMessage v-if="error || !data" icon="alert" title="İçerik yüklenemedi" text="Katalog servisine ulaşılamıyor." action-label="Yeniden dene" @action="refresh()" />
    <template v-else>
      <HeroCarousel :banners="data.banners" full-width />

      <section class="container home__wide home__center">
        <BaseHeading tone="ink">En çok satan ürünlerimiz</BaseHeading>
        <BestsellerCarousel :products="data.products" />
        <BaseButton variant="dark-outline" size="lg" to="/alisveris">Tümünü Görüntüle</BaseButton>
      </section>

      <section class="container home__wide"><StoryTabs :stories="stories" /></section>
      <StoreCarousel :slides="storeSlides" class="home__stores" />

      <section class="container home__narrow">
        <div class="home__menu">
          <BaseImage :src="photo('bakery')" alt="" fit="cover" ratio="1140 / 580" />
          <div><BaseHeading tone="ink">Menü</BaseHeading><p>Kahvenin yanına her sabah fırından çıkan hamur işleri, pastalar ve kurabiyeler. Gün boyu taze hazırlanan sandviçler ve mevsime göre değişen soğuk içecekler de menüde.</p><p>Alerjen bilgisini menü sayfasındaki tabloda bulabilirsin.</p><BaseButton variant="dark-outline" to="/kurumsal/menu">Tüm Menüyü Görüntüle</BaseButton></div>
        </div>
      </section>

      <section class="container home__promos">
        <PromoSplit :image="photo('barista')" tone="red" title="Kahve workshop" text="Evde demleme, latte art ve tadım günleri. Baristalarımızla küçük gruplar halinde çalışır, tarifini not alıp evde aynen tekrarlarsın. Önceden deneyim gerekmez; merak etmen yeterli." to="/kurumsal/etkinlikler" />
        <PromoSplit :image="photo('drying')" tone="green" title="Birlikte sorumluyuz: sürdürülebilir kahve" text="Kahve, iklime en duyarlı ürünlerden biri. Onu korumak çiftçinin olduğu kadar bizim de işimiz. Atığı azaltan, telveyi toprağa döndüren ve sevkiyatı sadeleştiren adımları her mağazada uyguluyoruz." to="/kurumsal/surdurulebilirlik" image-first />
      </section>

      <section class="container home__narrow home__blog">
        <BaseHeading tone="ink">Blog</BaseHeading>
        <ul><li v-for="post in data.posts" :key="post.slug"><MediaCard :image="post.image" :title="post.title" :text="post.excerpt" :to="`/blog/${post.slug}`" /></li></ul>
        <BaseButton variant="dark-outline" size="lg" to="/kurumsal/blog">Tümünü Görüntüle</BaseButton>
      </section>

      <MobilePromo class="home__mobile" />
    </template>
  </div>
</template>

<style scoped>
/* Ana sayfa bölümleri üç farklı genişlik kullanır */
.home__wide { --container: 1248px; padding-block: 32px; }
.home__narrow { --container: 1140px; padding-block: 24px 32px; }
.home__center { display: flex; flex-direction: column; align-items: center; gap: 24px; }
.home__center > .button, .home__blog > .button { min-height: 42px; padding: 8px 24px; }
.home__stores { padding-bottom: 28px; }
.home__menu { border-radius: 14px; background: var(--surface-3); overflow: hidden; }
.home__menu > div { display: flex; flex-direction: column; align-items: center; gap: 16px; padding: 28px 24px 32px; text-align: center; }
.home__menu p { max-width: 1040px; color: #364153; }
.home__promos { display: flex; flex-direction: column; gap: 32px; padding-block: 16px; }
.home__blog { display: flex; flex-direction: column; gap: 24px; }
.home__blog :deep(.heading) { font-size: 34px; }
.home__blog ul { display: grid; gap: 24px; }
.home__blog li > * { height: 100%; }
.home__blog > .button { align-self: center; }
.home__mobile { margin-top: 24px; }
@media (min-width: 768px) { .home__blog ul { grid-template-columns: 1fr 1fr; } }
@media (min-width: 1024px) {
  .home__wide { padding-block: 40px; }
  .home__center { gap: 48px; }
  .home__promos { gap: 64px; padding-block: 32px; }
  .home__blog { padding-top: 64px; }
}
</style>
