<script setup lang="ts">
import type { ApiResponse, Banner, Product, ProductListResponse, ProductSort } from '~/types'

definePageMeta({ layout: 'shop' })
const api = useApi()
const catalog = await useCatalog()
const list = async (query: Record<string, string | number>): Promise<Product[]> =>
  (await api.get<ProductListResponse<Product>>('/products', query)).data

const { data, error, refresh } = await usePageData('shop-home', async () => {
  const [banners, bestsellers, newest] = await Promise.all([
    api.get<ApiResponse<Banner[]>>('/banners', { placement: 'shop' }),
    list({ badge: 'bestseller', sort: 'bestselling', limit: 10 }),
    list({ badge: 'new', sort: 'newest', limit: 10 }),
  ])
  return { banners: banners.data, bestsellers, newest }
})

// "Tüm Ürünler" kendi sıralamasına sahip olduğu için ayrı çekilir.
const sort = ref<string>('recommended')
const { data: products } = await usePageData(() => `shop-all:${sort.value}`, () => list({ sort: sort.value as ProductSort, limit: 24 }))
const shown = shallowRef<Product[]>(products.value ?? [])
watch(products, (value) => { if (value) shown.value = value })

usePageSeo(() => ({ title: 'Online Mağaza', description: 'Çekirdek kahve, termos, kupa, demleme ekipmanı ve çaylar. 750 TL üzeri siparişlerde kargo ücretsiz.' }))
</script>

<template>
  <div>
    <h1 class="sr-only">Online Mağaza</h1>
    <StatusMessage v-if="error || !data" icon="alert" title="Mağaza yüklenemedi" text="Katalog servisine ulaşılamıyor." action-label="Yeniden dene" @action="refresh()" />
    <template v-else>
      <div class="container shop__hero"><HeroCarousel :banners="data.banners" /></div>
      <section class="container section">
        <SectionHeading title="Kategoriler" />
        <ul class="shop__categories"><li v-for="category in catalog.categories" :key="category.slug"><CategoryTile :category="category" /></li></ul>
      </section>
      <section class="container section"><SectionHeading title="Çok Satanlar" to="/alisveris/urunler/cok-satanlar" /><ProductCarousel :products="data.bestsellers" label="Çok satanlar" /></section>
      <section class="section section--tint"><div class="container"><SectionHeading title="Yeni Ürünler" to="/alisveris/urunler/yeni-urunler" /><ProductCarousel :products="data.newest" label="Yeni ürünler" /></div></section>
      <section class="container section">
        <SectionHeading title="Tüm Ürünler">
          <DropdownMenu v-model="sort" label="Sıralama" :options="sortOptions"><template #icon><BaseIcon name="sort" :size="20" /></template></DropdownMenu>
        </SectionHeading>
        <ProductCarousel :products="shown" label="Tüm ürünler" :rows="2" />
        <p class="shop__more"><BaseButton variant="dark-outline" to="/alisveris/urunler">Devamını Görüntüle</BaseButton></p>
      </section>
      <div class="container"><CollapsibleText :sections="guides.shop ?? []" /></div>
    </template>
  </div>
</template>

<style scoped>
.shop__hero { padding-top: 8px; }
.shop__categories { display: grid; grid-auto-flow: column; grid-auto-columns: 150px; gap: 8px; margin: -2px; padding: 2px; overflow-x: auto; scrollbar-width: none; }
.shop__more { margin-top: 24px; text-align: center; }
@media (min-width: 1024px) { .shop__hero { padding-top: 0; } .shop__categories { grid-auto-columns: 170px; gap: 24px; } }
</style>
