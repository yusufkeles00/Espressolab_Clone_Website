<script setup lang="ts">
import type { ApiResponse, Brand } from '~/types'

definePageMeta({ layout: 'shop' })
const slug = useRouteParam('slug')
const api = useApi()
await useCatalog()
const { data: brand } = await usePageData(() => `brand:${slug.value}`, async () => (await api.get<ApiResponse<Brand>>(`/brands/${slug.value}`)).data)
const { query, update, clear, result, pending, error, refresh } = await useProducts(() => ({ brand: [slug.value] }))
usePageSeo(() => ({ title: brand.value?.name ?? 'Marka', description: brand.value?.description ?? 'Marka ürünleri' }))
</script>

<template>
  <div class="container shop-page">
    <BreadcrumbNav separator="›" :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Alışveriş', to: '/alisveris' }, { label: brand?.name ?? 'Marka' }]" />
    <header v-if="brand" class="brand" :style="{ background: brand.color }">
      <p>Kuruluş: {{ brand.foundedYear }}</p>
      <strong>{{ brand.tagline }}</strong>
      <span>{{ brand.description }}</span>
    </header>
    <ProductListing :title="brand?.name ?? 'Marka'" hide-brands :result="result" :query="query" :pending="pending" :failed="!!error" @update="update" @clear="clear" @retry="refresh()" />
  </div>
</template>

<style scoped>
.brand { display: flex; flex-direction: column; gap: 8px; padding: 36px 28px; border-radius: var(--radius-lg); color: #fff; }
.brand strong { font-family: var(--font-display); font-size: 40px; font-weight: 400; line-height: 1; }
.brand span { max-width: 60ch; }
</style>
