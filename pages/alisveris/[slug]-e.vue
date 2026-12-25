<script setup lang="ts">
import type { ApiResponse, Crumb, Product, ProductListResponse } from '~/types'

definePageMeta({ layout: 'shop' })
const slug = useRouteParam('slug')
const api = useApi()
const catalog = await useCatalog()
const { data, error, refresh } = await usePageData(() => `product:${slug.value}`, async () => {
  const [product, similar, bestsellers] = await Promise.all([
    api.get<ApiResponse<Product>>(`/products/${slug.value}`),
    api.get<ApiResponse<Product[]>>(`/products/${slug.value}/similar`),
    api.get<ProductListResponse<Product>>('/products', { badge: 'bestseller', sort: 'bestselling', limit: 10 }),
  ])
  return { product: product.data, similar: similar.data, bestsellers: bestsellers.data }
})
const product = computed(() => data.value?.product)
const parent = computed(() => catalog.categories.find((c) => c.slug === product.value?.parentSlug))
const crumbs = computed<Crumb[]>(() => [
  { label: 'Ana Sayfa', to: '/' },
  { label: 'Alışveriş', to: '/alisveris' },
  ...(parent.value ? [{ label: parent.value.name, to: categoryPath(parent.value.slug) }] : []),
  { label: product.value?.name ?? 'Ürün' },
])

const { favorites, toggle } = useFavorites()
const isFavorite = computed(() => (product.value ? favorites.has(product.value.id) : false))
const tab = ref('details')
const tabs = [{ id: 'details', label: 'Ürün Açıklaması' }, { id: 'story', label: 'Meraklısına' }]

usePageSeo(() => ({ title: product.value?.name ?? 'Ürün', description: product.value?.description ?? 'Ürün detayı', image: product.value?.images[0] }))
</script>

<template>
  <div class="container shop-page shop-page--nav">
    <CategoryNav :active="product?.parentSlug" />
    <StatusMessage v-if="error || !product" icon="alert" title="Ürün yüklenemedi" text="Katalog servisine ulaşılamıyor." action-label="Yeniden dene" @action="refresh()" />
    <template v-else>
      <BreadcrumbNav separator="›" :items="crumbs" />
      <div class="product">
        <ProductGallery :images="product.images" :name="product.name">
          <template #overlay>
            <BaseBadge v-if="product.badges[0]" :kind="product.badges[0]" class="product__badge" />
            <button type="button" class="product__favorite" :class="{ 'is-on': isFavorite }" :aria-pressed="isFavorite" aria-label="Favorilere ekle" @click="toggle(product)"><BaseIcon name="heart" :size="24" :filled="isFavorite" /></button>
          </template>
        </ProductGallery>
        <ProductBuyBox :product="product" />
      </div>

      <section class="product__info">
        <ContentTabs v-model="tab" :tabs="tabs" />
        <div v-if="tab === 'details'" role="tabpanel">
          <dl><div v-for="detail in product.details" :key="detail.label"><dt>{{ detail.label }}:</dt><dd>{{ detail.value }}</dd></div></dl>
          <p>{{ product.description }}</p>
        </div>
        <p v-else role="tabpanel">{{ product.story }}</p>
      </section>
      <ReviewSection :product="product" />

      <section v-if="data?.bestsellers.length" class="product__more"><SectionHeading title="Çok Satanlar" tone="ink" to="/alisveris/urunler/cok-satanlar" /><ProductCarousel :products="data.bestsellers" label="Çok satanlar" mini /></section>
      <section v-if="data?.similar.length" class="product__more"><SectionHeading title="Benzer Ürünler" tone="ink" :to="categoryPath(product.categorySlug)" /><ProductCarousel :products="data.similar" label="Benzer ürünler" mini /></section>
    </template>
  </div>
</template>

<style scoped>
.product { display: grid; gap: 24px; margin-top: 8px; }
.product__badge { position: absolute; z-index: 1; top: 0; left: 17px; }
.product__favorite { position: absolute; z-index: 1; top: 12px; right: 11px; display: grid; place-items: center; width: 32px; height: 32px; color: #4a5565; transition: transform 0.2s; }
.product__favorite:hover { transform: scale(1.1); }
.product__favorite:hover, .product__favorite.is-on { color: var(--red); }
.product__info { margin-top: 32px; padding: 24px; border: 1px solid var(--line); border-radius: 10px; color: #364153; font-size: 14px; line-height: 20px; }
.product__info [role='tabpanel'] { display: flex; flex-direction: column; gap: 14px; max-width: 80ch; padding-top: 16px; }
.product__info dl > div { display: flex; gap: 4px; }
.product__info dt { color: #101828; font-weight: 600; }
.product__more { margin-top: 56px; }
@media (min-width: 768px) { .product { grid-template-columns: 336px minmax(0, 1fr); gap: 32px; } }
</style>
