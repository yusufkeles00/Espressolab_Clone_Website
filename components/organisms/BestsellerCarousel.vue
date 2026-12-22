<script setup lang="ts">
import type { Product } from '~/types'

/** Ana sayfadaki büyük ürün kartları. Üzerine gelince alttan "Sepete Ekle" şeridi açılır. */
defineProps<{ products: Product[] }>()
const { addProduct } = useCart()
const track = useTemplateRef<HTMLUListElement>('track')

const autoplay = useAutoplay(() => {
  const element = track.value
  if (!element) return
  const isEnd = element.scrollLeft + element.clientWidth >= element.scrollWidth - 4
  const step = (element.firstElementChild?.clientWidth ?? 0) + 24
  if (isEnd) element.scrollTo({ left: 0, behavior: 'smooth' })
  else element.scrollBy({ left: step, behavior: 'smooth' })
}, 4000)
</script>

<template>
  <ul ref="track" class="bestsellers" aria-label="En çok satan ürünler" v-on="autoplay">
    <li v-for="product in products" :key="product.id">
      <NuxtLink :to="productPath(product.slug)">
        <BaseImage :src="product.images[0] ?? ''" alt="" />
        <span class="bestsellers__name">{{ product.name }}</span>
        <BasePrice :value="product.price" />
      </NuxtLink>
      <button type="button" class="bestsellers__add" :disabled="product.stock < 1" :aria-label="`${product.name}: sepete ekle`" @click="addProduct(product)">{{ product.stock < 1 ? 'Tükendi' : 'Sepete Ekle' }}</button>
    </li>
  </ul>
</template>

<style scoped>
.bestsellers { display: grid; grid-auto-flow: column; grid-auto-columns: 72%; gap: 16px; width: 100%; overflow-x: auto; scroll-snap-type: x proximity; scrollbar-width: none; }
.bestsellers li { position: relative; border: 1px solid var(--line); border-radius: 16px; background: #fff; scroll-snap-align: start; overflow: hidden; transition: background 0.3s; }
.bestsellers li:hover { background: #f9f9f9; }
.bestsellers a { display: flex; flex-direction: column; align-items: center; height: 100%; min-height: 380px; padding: 32px 16px 62px; text-align: center; }
.bestsellers :deep(.image) { width: 244px; max-width: 100%; }
.bestsellers__name { margin: 20px 0 8px; color: #272727; font-size: 17px; font-weight: 600; line-height: 24px; }
.bestsellers :deep(.price) { font-size: 20px; font-weight: 700; }
.bestsellers__add { position: absolute; inset: auto 0 0; display: none; height: 42px; background: var(--red); color: #fff; font-size: 17px; font-weight: 500; opacity: 0; transition: opacity 0.3s; }
.bestsellers__add:hover { background: var(--red-dark); }
.bestsellers li:hover .bestsellers__add, .bestsellers__add:focus-visible { opacity: 1; }
@media (min-width: 768px) { .bestsellers { grid-auto-columns: calc((100% - 24px) / 2); gap: 24px; } }
@media (min-width: 1024px) {
  .bestsellers { grid-auto-columns: calc((100% - 48px) / 3); }
  .bestsellers a { min-height: 432px; }
  .bestsellers__add { display: block; }
}
</style>
