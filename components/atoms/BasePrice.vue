<script setup lang="ts">
defineProps<{ value: number; struck?: boolean; size?: 'sm' | 'md' | 'lg' }>()
</script>

<template>
  <s v-if="struck" class="price price--struck"><span class="sr-only">Eski fiyat </span>{{ formatPrice(value) }}</s>
  <span v-else class="price" :class="`price--${size ?? 'md'}`">{{ formatPrice(value) }}</span>
</template>

<style scoped>
.price { font-weight: 700; white-space: nowrap; font-variant-numeric: tabular-nums; }
.price--sm { font-size: 14px; }
.price--md { font-size: 18px; }
.price--lg { font-size: 24px; font-weight: 600; color: #121212; }
.price--struck { color: #99a1af; font-size: 12px; font-weight: 400; }
</style>
