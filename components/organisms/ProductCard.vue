<script setup lang="ts">
import type { Product } from '~/types'

const props = defineProps<{ product: Product }>()
const { addProduct } = useCart()
const { favorites, toggle } = useFavorites()
const ui = useUiStore()
const isFavorite = computed(() => favorites.has(props.product.id))
</script>

<template>
  <article class="card">
    <BaseBadge v-if="product.badges[0]" :kind="product.badges[0]" class="card__badge" />
    <div class="card__tools">
      <button type="button" class="card__favorite" :class="{ 'is-on': isFavorite }" :aria-pressed="isFavorite" :aria-label="`${product.name}: favorilere ekle`" @click="toggle(product)"><BaseIcon name="heart" :size="27" :filled="isFavorite" /></button>
      <button type="button" class="card__quick" :aria-label="`${product.name}: hızlı bakış`" @click="ui.openQuickView(product.slug)"><BaseIcon name="eye" :size="24" /></button>
    </div>
    <NuxtLink :to="productPath(product.slug)" class="card__link">
      <BaseImage :src="product.images[0] ?? ''" alt="" />
      <h3>{{ product.name }}</h3>
      <ProductPrice :price="product.price" :old-price="product.oldPrice" />
    </NuxtLink>
    <BaseButton variant="outline" block :disabled="product.stock < 1" @click="addProduct(product)">{{ product.stock < 1 ? 'Tükendi' : 'Sepete Ekle' }}</BaseButton>
  </article>
</template>

<style scoped>
.card { position: relative; display: flex; flex-direction: column; height: 100%; padding: 16px 8px; border: 1px solid rgb(179 185 196 / 25%); border-radius: 16px; background: #fff; text-align: center; transition: box-shadow 0.25s; }
.card:hover { box-shadow: 0 4px 10px rgb(0 0 0 / 10%); }
.card__badge { position: absolute; z-index: 1; top: 0; left: 15px; }
.card__tools { position: absolute; z-index: 1; top: 8px; right: 7px; display: flex; flex-direction: column; }
.card__tools button { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; color: #4a5565; }
.card__tools button:hover, .card__favorite.is-on { color: var(--red); }
.card__link { display: flex; flex: 1; flex-direction: column; align-items: center; margin-bottom: 16px; }
.card__link :deep(.image) { width: 146px; margin: 2px 0 11px; }
.card h3 { margin-bottom: 4px; font-size: 14px; font-weight: 600; line-height: 1.375; text-wrap: balance; }
@media (hover: hover) {
  .card__quick { opacity: 0; transition: opacity 0.2s; }
  .card:hover .card__quick, .card__quick:focus-visible { opacity: 1; }
}
@media (min-width: 1024px) { .card { padding: 16px; } .card__badge { left: 18px; } }
</style>
