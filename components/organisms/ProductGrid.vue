<script setup lang="ts">
import type { Product } from '~/types'

withDefaults(defineProps<{ products: Product[]; pending?: boolean; skeletons?: number }>(), { skeletons: 8 })
</script>

<template>
  <ul class="grid" :aria-busy="pending || undefined">
    <template v-if="pending && !products.length"><li v-for="n in skeletons" :key="n"><ProductCardSkeleton /></li></template>
    <li v-for="product in products" v-else :key="product.id" :class="{ 'is-stale': pending }"><ProductCard :product="product" /></li>
  </ul>
</template>

<style scoped>
.grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px 8px; }
.is-stale { opacity: 0.5; transition: opacity 0.2s; }
@media (min-width: 768px) { .grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (min-width: 1024px) { .grid { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px 32px; } }
</style>
