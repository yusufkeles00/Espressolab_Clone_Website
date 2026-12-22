<script setup lang="ts">
defineProps<{ active?: boolean }>()
</script>

<template>
  <span class="tag" :class="{ 'tag--active': active }"><slot /></span>
</template>

<style scoped>
.tag { display: inline-flex; align-items: center; gap: 6px; padding: 4px 12px; border-radius: var(--radius-full); background: var(--surface-3); color: var(--ink-2); font-size: 13px; }
.tag--active { background: var(--red-soft); color: var(--red); }
</style>
