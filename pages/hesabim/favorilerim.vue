<script setup lang="ts">
import type { Product, ProductListResponse } from '~/types'

definePageMeta({ layout: 'account', middleware: 'auth' })
const favorites = useFavoritesStore()
const api = useApi()
// Kalp kaldırılınca ürün listeden hemen düşsün diye liste favori kimliklerine göre süzülür.
const ids = computed(() => [...favorites.ids].sort().join(','))
const { data, status, error, refresh } = useAsyncData(
  () => `favorites:${ids.value}`,
  async () => (ids.value ? (await api.get<ProductListResponse<Product>>('/products', { ids: ids.value, limit: 100 })).data : []),
  { server: false, default: () => [] as Product[] },
)
const products = computed(() => data.value.filter((product) => favorites.has(product.id)))
usePageSeo(() => ({ title: 'Favorilerim', description: 'Beğendiğin ürünler' }))
</script>

<template>
  <div>
    <div class="panel-head"><h1>Favorilerim</h1><span v-if="products.length">{{ products.length }} ürün</span></div>
    <StatusMessage v-if="error" icon="alert" title="Favorilerin yüklenemedi" action-label="Yeniden dene" @action="refresh()" />
    <StatusMessage v-else-if="status !== 'pending' && !products.length" icon="heart" title="Favori ürünün yok" text="Ürün kartlarındaki kalbe dokunarak favorilerine ekleyebilirsin." action-label="Ürünlere Göz At" to="/alisveris/urunler" />
    <ProductGrid v-else :products="products" :pending="status === 'pending'" :skeletons="3" class="favorites" />
  </div>
</template>

<style scoped>
@media (min-width: 1024px) { .favorites { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
</style>
