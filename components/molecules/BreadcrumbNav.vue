<script setup lang="ts">
import type { Crumb } from '~/types'

defineProps<{ items: Crumb[]; separator?: '›' | '>' }>()
</script>

<template>
  <nav class="breadcrumb" aria-label="Sayfa yolu" :style="{ '--separator': `'${separator ?? '>'}'` }">
    <ol>
      <li v-for="(item, index) in items" :key="item.label">
        <NuxtLink v-if="item.to && index < items.length - 1" :to="item.to">{{ item.label }}</NuxtLink>
        <span v-else aria-current="page">{{ item.label }}</span>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.breadcrumb ol { display: flex; flex-wrap: wrap; font-size: 14px; line-height: 20px; color: var(--muted); }
.breadcrumb li:not(:last-child)::after { content: var(--separator); margin-inline: 5px; }
.breadcrumb a:hover { text-decoration: underline; }
.breadcrumb [aria-current] { font-weight: 500; }
</style>
