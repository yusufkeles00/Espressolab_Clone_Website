<script setup lang="ts">
withDefaults(defineProps<{ level?: 1 | 2 | 3; size?: 'sm' | 'md' | 'lg'; tone?: 'slate' | 'ink' }>(), { level: 2, size: 'md', tone: 'slate' })
</script>

<template>
  <component :is="`h${level}`" class="heading" :class="[`heading--${size}`, `heading--${tone}`]"><slot /></component>
</template>

<style scoped>
.heading { font-family: var(--font-display); font-weight: 400; line-height: 1; letter-spacing: 0.01em; text-transform: uppercase; text-wrap: balance; }
.heading--sm { font-size: 24px; }
.heading--md { font-size: 24px; }
.heading--lg { font-size: 36px; }
.heading--slate { color: var(--slate); }
.heading--ink { color: #232321; }
@media (min-width: 1024px) {
  .heading--sm { font-size: 36px; }
  .heading--md { font-size: 38px; }
  .heading--lg { font-size: 48px; }
}
</style>
