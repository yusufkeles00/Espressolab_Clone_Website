<script setup lang="ts">
const props = withDefaults(defineProps<{ src: string; alt: string; ratio?: string; fit?: 'cover' | 'contain'; eager?: boolean }>(), { ratio: '1 / 1', fit: 'contain' })
const failed = ref(false)
watch(() => props.src, () => { failed.value = false })
</script>

<template>
  <span v-if="failed" class="image image--empty" :style="{ aspectRatio: ratio }" :role="alt ? 'img' : undefined" :aria-label="alt || undefined" />
  <img v-else :src="src" :alt="alt" class="image" :style="{ aspectRatio: ratio, objectFit: fit }" :loading="eager ? 'eager' : 'lazy'" decoding="async" @error="failed = true">
</template>

<style scoped>
.image { display: block; width: 100%; height: auto; }
.image--empty { background: linear-gradient(135deg, #ece7e0, #d9d1c6); }
</style>
