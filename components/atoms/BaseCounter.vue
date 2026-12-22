<script setup lang="ts">
defineProps<{ value: number }>()
</script>

<template>
  <span v-if="value > 0" class="counter">{{ value > 99 ? '99+' : value }}</span>
</template>

<style scoped>
.counter { display: grid; place-items: center; min-width: 18px; height: 18px; padding: 0 5px; border-radius: 9px; background: var(--red); color: #fff; font-size: 11px; font-weight: 700; line-height: 1; }
</style>
