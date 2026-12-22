<script setup lang="ts">
import type { Crumb } from '~/types'

/** Kampanya, etkinlik ve blog detaylarının ortak dar sütunu */
defineProps<{ crumbs: Crumb[]; title: string; image: string }>()
</script>

<template>
  <article class="article">
    <BreadcrumbNav :items="crumbs" />
    <h1>{{ title }}</h1>
    <BaseImage :src="image" alt="" fit="cover" ratio="2 / 1" eager />
    <div class="article__body"><slot /></div>
  </article>
</template>

<style scoped>
.article { width: 100%; max-width: calc(736px + var(--gutter) * 2); margin-inline: auto; padding: 24px var(--gutter) 64px; }
.article h1 { margin-block: 20px 24px; font-size: 24px; font-weight: 700; line-height: 1.25; text-wrap: balance; }
.article > :deep(.image) { border-radius: 10px; }
.article__body { display: flex; flex-direction: column; align-items: flex-start; gap: 16px; margin-top: 32px; color: #364153; line-height: 28px; }
.article__body :deep(h2) { margin-top: 16px; color: #101828; font-size: 24px; font-weight: 700; line-height: 32px; }
@media (min-width: 1024px) { .article { padding-top: 48px; } .article h1 { font-size: 30px; } }
</style>
