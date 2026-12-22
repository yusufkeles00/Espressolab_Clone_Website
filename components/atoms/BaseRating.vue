<script setup lang="ts">
const props = defineProps<{ value: number }>()
const width = computed(() => `${(props.value / 5) * 100}%`)
</script>

<template>
  <span class="rating" role="img" :aria-label="`5 üzerinden ${value.toLocaleString('tr-TR')} puan`">
    <span class="rating__fill" :style="{ width }">★★★★★</span>★★★★★
  </span>
</template>

<style scoped>
.rating { position: relative; display: inline-block; color: var(--line); font-size: 16px; line-height: 1; letter-spacing: 1px; }
.rating__fill { position: absolute; inset: 0 auto 0 0; overflow: hidden; color: var(--orange); white-space: nowrap; }
</style>
