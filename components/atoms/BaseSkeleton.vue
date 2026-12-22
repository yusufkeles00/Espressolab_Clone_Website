<script setup lang="ts">
withDefaults(defineProps<{ width?: string; height?: string; radius?: string }>(), { width: '100%', height: '16px', radius: '8px' })
</script>

<template>
  <span class="skeleton" :style="{ width, height, borderRadius: radius }" aria-hidden="true" />
</template>

<style scoped>
.skeleton { display: block; background: linear-gradient(100deg, #eee 40%, #f7f7f7 50%, #eee 60%) 0 0 / 300% 100%; animation: shimmer 1.4s linear infinite; }
@keyframes shimmer { from { background-position: 100% 0; } to { background-position: 0 0; } }
</style>
