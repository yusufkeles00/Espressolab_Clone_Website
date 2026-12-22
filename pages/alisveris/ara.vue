<script setup lang="ts">
definePageMeta({ layout: 'shop' })
const route = useRoute()
const term = computed(() => (typeof route.query.q === 'string' ? route.query.q.trim() : ''))
const catalog = await useCatalog()
// Boş aramada /search 400 döner; o durumda bütün ürünler listelenir.
const { query, update, clear, result, pending, error, refresh } = await useProducts(() => (term.value ? { q: term.value } : {}), () => (term.value ? '/search' : '/products'))
const title = computed(() => (term.value ? `“${term.value}” için sonuçlar` : 'Tüm Ürünler'))
const isEmpty = computed(() => !pending.value && result.value?.meta.total === 0)
usePageSeo(() => ({ title: title.value, description: `${term.value || 'Ürün'} araması` }))
</script>

<template>
  <div class="container shop-page">
    <BreadcrumbNav separator="›" :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Alışveriş', to: '/alisveris' }, { label: 'Arama' }]" />
    <ProductListing :title="title" empty-text="Yazımı kontrol et ya da daha kısa bir kelime dene." :result="result" :query="query" :pending="pending" :failed="!!error" @update="update" @clear="clear" @retry="refresh()" />
    <section v-if="isEmpty">
      <SectionHeading title="Kategorilere göz at" />
      <ul class="tiles"><li v-for="category in catalog.categories" :key="category.slug"><CategoryTile :category="category" /></li></ul>
    </section>
  </div>
</template>

<style scoped>
.tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 16px; }
</style>
