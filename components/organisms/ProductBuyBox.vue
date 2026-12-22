<script setup lang="ts">
import type { Product } from '~/types'

/** Fiyat, seçenek, adet ve sepete ekleme. Ürün sayfası ve hızlı önizleme ortak kullanır. */
const props = defineProps<{ product: Product; level?: 1 | 2 }>()
const { addProduct } = useCart()
const variantId = ref('')
const quantity = ref(1)

watch(() => props.product.id, () => {
  variantId.value = props.product.variants?.options[0]?.id ?? ''
  quantity.value = 1
}, { immediate: true })

const submit = (): void => addProduct(props.product, quantity.value, props.product.variants?.options.find((o) => o.id === variantId.value))
</script>

<template>
  <div class="buy">
    <BaseHeading :level="level ?? 1" size="sm" class="buy__title">{{ product.name }}</BaseHeading>
    <ProductPrice :price="product.price" :old-price="product.oldPrice" size="lg" inline />
    <VariantPicker v-if="product.variants" v-model="variantId" :group="product.variants" />
    <div class="buy__row">
      <QuantitySelector v-model="quantity" :max="Math.max(1, product.stock)" />
      <BaseButton class="buy__submit" :disabled="product.stock < 1" @click="submit">{{ product.stock < 1 ? 'Tükendi' : 'Sepete Ekle' }}</BaseButton>
    </div>
    <p class="buy__meta">
      <span>Marka: <NuxtLink :to="brandPath(product.brandSlug)">{{ product.brandName }}</NuxtLink></span>
      <span><BaseRating :value="product.rating" /> {{ product.rating.toLocaleString('tr-TR') }} ({{ product.reviewCount }} değerlendirme)</span>
      <span v-if="product.stock > 0 && product.stock <= 8" class="buy__stock">Son {{ product.stock }} ürün</span>
    </p>
  </div>
</template>

<style scoped>
.buy { display: flex; flex-direction: column; gap: 16px; }
.buy__title { color: #000; }
.buy__row { display: flex; gap: 16px; margin-top: 8px; }
.buy__submit { flex: 1; max-width: 361px; min-height: 56px; }
.buy__meta { display: flex; flex-wrap: wrap; gap: 6px 20px; color: var(--slate); font-size: 14px; }
.buy__meta a { color: var(--red); font-weight: 600; }
.buy__meta a:hover { text-decoration: underline; }
.buy__stock { color: var(--red); font-weight: 600; }
</style>
