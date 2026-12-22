<script setup lang="ts">
definePageMeta({ layout: 'shop' })
await useCatalog()
const { query, update, clear, result, pending, error, refresh } = await useProducts(() => ({}))
usePageSeo(() => ({ title: 'Tüm Ürünler', description: 'Kahve, çay, termos, kupa ve demleme ekipmanlarının tamamı.' }))
</script>

<template>
  <div class="container shop-page shop-page--nav">
    <CategoryNav />
    <BreadcrumbNav separator="›" :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Alışveriş', to: '/alisveris' }, { label: 'Ürünler', to: '/alisveris/urunler' }, { label: 'Tüm Ürünler' }]" />
    <ProductListing title="Tüm Ürünler" :result="result" :query="query" :pending="pending" :failed="!!error" @update="update" @clear="clear" @retry="refresh()" />
  </div>
</template>
