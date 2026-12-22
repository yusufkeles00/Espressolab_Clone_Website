<script setup lang="ts">
import type { Category, Product, ProductListResponse, ProductQuery, ProductSort } from '~/types'

/** Başlık, sıralama, filtre, ızgara ve sayfalama: bütün listeleme sayfaları bunu kullanır. */
const props = defineProps<{
  title: string
  /** Filtre panelinde bağlantı olarak listelenen alt kategoriler */
  subcategories?: Category[]
  result: ProductListResponse<Product> | null | undefined
  query: ProductQuery
  pending: boolean
  failed: boolean
  hideBrands?: boolean
  emptyText?: string
}>()
const emit = defineEmits<{ update: [patch: Partial<ProductQuery>]; clear: []; retry: [] }>()
const ui = useUiStore()

const sort = computed({ get: () => props.query.sort ?? 'recommended', set: (value: string) => emit('update', { sort: value as ProductSort }) })
const brandNames = computed(() => new Map(props.result?.facets.brands.map((b) => [b.slug, b.name])))

/** Etkin filtreler, tek tıkla kaldırılabilen etiketler olarak gösterilir. */
const chips = computed(() => {
  const { brand = [], minPrice, maxPrice, inStock, onSale } = props.query
  const list: { label: string; patch: Partial<ProductQuery> }[] = []
  if (!props.hideBrands) for (const slug of brand) list.push({ label: brandNames.value.get(slug) ?? slug, patch: { brand: brand.filter((s) => s !== slug) } })
  if (minPrice) list.push({ label: `En az ${formatPrice(minPrice)}`, patch: { minPrice: undefined } })
  if (maxPrice) list.push({ label: `En çok ${formatPrice(maxPrice)}`, patch: { maxPrice: undefined } })
  if (inStock) list.push({ label: 'Stokta', patch: { inStock: false } })
  if (onSale) list.push({ label: 'İndirimde', patch: { onSale: false } })
  return list
})

const changePage = (page: number): void => {
  emit('update', { page })
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <section class="listing">
    <div class="listing__top">
      <BaseHeading :level="1">{{ title }}</BaseHeading>
      <div class="listing__tools">
        <button type="button" class="listing__filter" @click="ui.open('filters')"><BaseIcon name="filter" :size="20" />Filtrele<BaseCounter :value="chips.length" /></button>
        <DropdownMenu v-model="sort" label="Sıralama" :options="sortOptions"><template #icon><BaseIcon name="sort" :size="20" /></template></DropdownMenu>
      </div>
    </div>
    <ul v-if="chips.length" class="listing__chips">
      <li v-for="chip in chips" :key="chip.label"><button type="button" :aria-label="`${chip.label} filtresini kaldır`" @click="emit('update', chip.patch)"><BaseTag active>{{ chip.label }}<BaseIcon name="close" :size="13" /></BaseTag></button></li>
      <li><BaseButton variant="plain" size="sm" @click="emit('clear')">Tümünü temizle</BaseButton></li>
    </ul>

    <StatusMessage v-if="failed" icon="alert" title="Ürünler yüklenemedi" text="Katalog servisine ulaşılamıyor. Bağlantını kontrol edip yeniden dene." action-label="Yeniden dene" @action="emit('retry')" />
    <StatusMessage v-else-if="result && !result.data.length && !pending" icon="search" title="Eşleşen ürün yok" :text="emptyText ?? 'Filtreleri azaltarak daha fazla ürün görebilirsin.'" :action-label="chips.length ? 'Filtreleri temizle' : undefined" @action="emit('clear')" />
    <template v-else>
      <ProductGrid :products="result?.data ?? []" :pending="pending" />
      <PaginationNav v-if="result" :page="result.meta.page" :total-pages="result.meta.totalPages" @change="changePage" />
    </template>

    <FilterDrawer
      v-if="result" :open="ui.overlay === 'filters'" :query="query" :brands="result.facets.brands" :price="result.facets.price" :total="result.meta.total"
      :hide-brands="hideBrands" :subcategories="subcategories" @close="ui.close()" @update="emit('update', $event)" @clear="emit('clear')"
    />
  </section>
</template>

<style scoped>
.listing__top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px; min-height: 57px; margin-bottom: 32px; }
.listing__tools { display: flex; gap: 10px; }
.listing__filter { display: inline-flex; align-items: center; gap: 10px; min-height: 39px; padding: 8px 14px; border: 1px solid #d1d5dc; border-radius: 10px; color: var(--slate); font-size: 14px; }
.listing__filter:hover { background: #f3f4f6; }
.listing__chips { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 20px; }
</style>
