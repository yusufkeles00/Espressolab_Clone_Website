<script setup lang="ts">
defineProps<{ title: string; to?: string; linkLabel?: string; tone?: 'slate' | 'ink' }>()
</script>

<template>
  <div class="section-heading">
    <BaseHeading :tone="tone">{{ title }}</BaseHeading>
    <slot />
    <NuxtLink v-if="to" :to="to" class="section-heading__link">{{ linkLabel ?? 'Tümünü Görüntüle' }} <BaseIcon name="arrow-right" :size="15" /></NuxtLink>
  </div>
</template>

<style scoped>
.section-heading { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 30px; margin-bottom: 16px; }
.section-heading__link { display: inline-flex; align-items: center; gap: 6px; color: var(--red); font-size: 14px; font-weight: 600; white-space: nowrap; }
.section-heading__link:hover { text-decoration: underline; text-underline-offset: 4px; }
@media (min-width: 768px) { .section-heading { min-height: 57px; } }
</style>
