<script setup lang="ts">
import type { ApiResponse, Product } from '~/types'

const ui = useUiStore()
const api = useApi()
const product = ref<Product | null>(null)
const failed = ref(false)
const isOpen = computed(() => ui.overlay === 'quick-view')

const load = async (): Promise<void> => {
  const slug = ui.quickViewSlug
  if (!slug) return
  product.value = null
  failed.value = false
  try {
    const { data } = await api.get<ApiResponse<Product>>(`/products/${slug}`)
    if (slug === ui.quickViewSlug) product.value = data
  } catch {
    failed.value = true
  }
}
watch(isOpen, (open) => { if (open) void load() })
</script>

<template>
  <AppDialog :open="isOpen" title="Hızlı Bakış" hide-title @close="ui.close()">
    <StatusMessage v-if="failed" icon="alert" title="Ürün yüklenemedi" action-label="Yeniden dene" @action="load" />
    <div v-else-if="!product" class="quick__loading"><BaseSpinner /></div>
    <div v-else class="quick">
      <ProductGallery :images="product.images" :name="product.name" />
      <div>
        <ProductBuyBox :product="product" :level="2" />
        <BaseButton variant="plain" :to="productPath(product.slug)">Ürün sayfasına git</BaseButton>
      </div>
    </div>
  </AppDialog>
</template>

<style scoped>
.quick { display: grid; gap: 24px; }
.quick__loading { display: grid; place-items: center; min-height: 320px; }
@media (min-width: 768px) { .quick { grid-template-columns: 300px 1fr; } }
</style>
