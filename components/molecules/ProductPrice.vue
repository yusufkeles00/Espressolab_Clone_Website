<script setup lang="ts">
defineProps<{ price: number; oldPrice: number | null; size?: 'sm' | 'md' | 'lg'; inline?: boolean }>()
</script>

<template>
  <div class="product-price" :class="{ 'product-price--inline': inline }">
    <BasePrice v-if="oldPrice" :value="oldPrice" struck />
    <BasePrice :value="price" :size="size" />
  </div>
</template>

<style scoped>
.product-price { display: flex; flex-direction: column; align-items: center; line-height: 16px; }
.product-price--inline { flex-flow: row-reverse wrap; justify-content: flex-end; gap: 4px 10px; }
.product-price--inline :deep(.price--struck) { font-size: 14px; }
.product-price :deep(.price--md) { line-height: 28px; }
</style>
