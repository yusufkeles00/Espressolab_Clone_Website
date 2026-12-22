<script setup lang="ts">
import type { Category, PriceRange, ProductQuery } from '~/types'

const props = defineProps<{
  open: boolean
  query: ProductQuery
  brands: { slug: string; name: string; count: number }[]
  price: PriceRange
  total: number
  /** Marka sayfasında marka filtresi gösterilmez */
  hideBrands?: boolean
  subcategories?: Category[]
}>()
const emit = defineEmits<{ close: []; update: [patch: Partial<ProductQuery>]; clear: [] }>()

const toggleBrand = (slug: string): void => {
  const current = props.query.brand ?? []
  emit('update', { brand: current.includes(slug) ? current.filter((s) => s !== slug) : [...current, slug] })
}
const inStock = computed({ get: () => props.query.inStock ?? false, set: (value) => emit('update', { inStock: value }) })
const onSale = computed({ get: () => props.query.onSale ?? false, set: (value) => emit('update', { onSale: value }) })
</script>

<template>
  <AppDialog :open="open" title="Filtrele" side="right" @close="emit('close')">
    <div class="filters">
      <nav v-if="subcategories?.length" aria-label="Alt kategoriler">
        <h3>Alt kategori</h3>
        <ul><li v-for="category in subcategories" :key="category.slug"><NuxtLink :to="categoryPath(category.slug)">{{ category.name }} <small>({{ category.productCount }})</small></NuxtLink></li></ul>
      </nav>
      <fieldset v-if="!hideBrands && brands.length">
        <legend>Marka</legend>
        <BaseCheckbox v-for="brand in brands" :key="brand.slug" :model-value="query.brand?.includes(brand.slug) ?? false" @update:model-value="toggleBrand(brand.slug)">{{ brand.name }} <small>({{ brand.count }})</small></BaseCheckbox>
      </fieldset>
      <fieldset>
        <legend>Fiyat</legend>
        <PriceRangeInput :bounds="price" :min="query.minPrice" :max="query.maxPrice" @apply="(minPrice, maxPrice) => emit('update', { minPrice, maxPrice })" />
      </fieldset>
      <fieldset>
        <legend>Durum</legend>
        <BaseCheckbox v-model="inStock">Yalnızca stokta olanlar</BaseCheckbox>
        <BaseCheckbox v-model="onSale">İndirimdekiler</BaseCheckbox>
      </fieldset>
    </div>
    <template #footer>
      <div class="filters__actions">
        <BaseButton variant="outline" @click="emit('clear')">Temizle</BaseButton>
        <BaseButton @click="emit('close')">{{ total }} ürünü göster</BaseButton>
      </div>
    </template>
  </AppDialog>
</template>

<style scoped>
.filters { display: flex; flex-direction: column; gap: 28px; }
.filters fieldset { display: flex; flex-direction: column; gap: 12px; }
.filters legend { margin-bottom: 12px; font-weight: 600; }
.filters h3 { margin-bottom: 8px; font-size: 16px; font-weight: 600; }
.filters nav a { display: block; padding-block: 6px; font-size: 14px; }
.filters nav a:hover { color: var(--red); }
.filters small { color: var(--muted); }
.filters__actions { display: grid; grid-template-columns: 1fr 1.6fr; gap: 10px; }
</style>
