<script setup lang="ts">
import type { Review } from '~/types'

defineProps<{ review: Review; showProduct?: boolean }>()
</script>

<template>
  <article class="review">
    <header class="review__head">
      <BaseRating :value="review.rating" />
      <strong>{{ review.userName }}</strong>
      <time :datetime="review.createdAt">{{ formatDate(review.createdAt) }}</time>
    </header>
    <NuxtLink v-if="showProduct" :to="productPath(review.productSlug)" class="review__product">{{ review.productName }}</NuxtLink>
    <p>{{ review.text }}</p>
    <div v-if="$slots.default" class="review__actions"><slot /></div>
  </article>
</template>

<style scoped>
.review { display: flex; flex-direction: column; gap: 8px; padding-block: 18px; border-bottom: 1px solid var(--line); font-size: 14px; }
.review__head { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 12px; }
.review__head time { color: var(--muted); font-size: 13px; }
.review__product { color: var(--red); font-weight: 600; }
.review__product:hover { text-decoration: underline; }
.review p { color: #364153; line-height: 1.6; }
</style>
