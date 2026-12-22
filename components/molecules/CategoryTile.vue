<script setup lang="ts">
import type { Category } from '~/types'

defineProps<{ category: Category }>()
</script>

<template>
  <NuxtLink :to="categoryPath(category.slug)" class="tile">
    <BaseImage :src="category.image" alt="" />
    <span>{{ category.name }}</span>
  </NuxtLink>
</template>

<style scoped>
.tile { display: flex; flex-direction: column; align-items: center; justify-content: space-between; height: 178px; padding: 14px 16px 20px; border-radius: 16px; background: var(--surface-2); transition: box-shadow 0.2s; font-size: 14px; font-weight: 500; text-align: center; }
.tile:hover { box-shadow: 0 1px 3px rgb(0 0 0 / 18%); }
.tile :deep(img) { max-width: 122px; }
</style>
