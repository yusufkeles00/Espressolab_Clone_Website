<script setup lang="ts">
withDefaults(defineProps<{ size?: number }>(), { size: 28 })
</script>

<template>
  <span class="spinner" role="status" :style="{ width: `${size}px`, height: `${size}px` }"><span class="sr-only">Yükleniyor</span></span>
</template>

<style scoped>
.spinner { display: inline-block; border: 3px solid var(--line); border-top-color: var(--red); border-radius: 50%; animation: spin 0.8s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
</style>
