<script setup lang="ts">
import type { Product } from '~/types'

/** Yatay küçük kart: sepet ve ürün sayfasındaki öneriler */
const props = defineProps<{ product: Product }>()
const { addProduct } = useCart()
const { favorites, toggle } = useFavorites()
const isFavorite = computed(() => favorites.has(props.product.id))
</script>

<template>
  <article class="mini">
    <NuxtLink :to="productPath(product.slug)" tabindex="-1" aria-hidden="true" class="mini__image"><BaseImage :src="product.images[0] ?? ''" alt="" /></NuxtLink>
    <div class="mini__body">
      <NuxtLink :to="productPath(product.slug)" class="mini__name">{{ product.name }}</NuxtLink>
      <p class="mini__price">{{ formatPrice(product.price) }}</p>
      <BaseButton variant="outline" block :disabled="product.stock < 1" @click="addProduct(product)">{{ product.stock < 1 ? 'Tükendi' : 'Sepete Ekle' }}</BaseButton>
    </div>
    <button type="button" class="mini__favorite" :class="{ 'is-on': isFavorite }" :aria-pressed="isFavorite" :aria-label="`${product.name}: favorilere ekle`" @click="toggle(product)"><BaseIcon name="heart" :size="24" :filled="isFavorite" /></button>
  </article>
</template>

<style scoped>
.mini { display: grid; grid-template-columns: 80px 1fr 24px; gap: 8px; height: 134px; padding: 16px; border: 1px solid var(--line); border-radius: 14px; background: #fff; transition: box-shadow 0.25s; }
.mini:hover { box-shadow: 0 4px 10px rgb(0 0 0 / 10%); }
.mini__image { align-self: center; }
.mini__body { display: flex; flex-direction: column; min-width: 0; }
.mini__name { display: -webkit-box; overflow: hidden; color: #1e2939; font-size: 14px; font-weight: 500; line-height: 1.375; -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
.mini__price { margin-top: 3px; font-size: 16px; font-weight: 600; }
.mini__body :deep(.button) { min-height: 26px; margin-top: auto; padding-block: 2px; font-size: 12px; }
.mini__favorite { align-self: start; color: #4a5565; }
.mini__favorite:hover, .mini__favorite.is-on { color: var(--red); }
</style>
