<script setup lang="ts">
import type { BlogPost, PaginatedResponse } from '~/types'

const api = useApi()
const { data, error, refresh } = await usePageData('blog', () => api.get<PaginatedResponse<BlogPost>>('/blog', { limit: 24 }))
const posts = computed(() => data.value?.data ?? [])
usePageSeo(() => ({ title: 'Blog', description: 'Demleme ipuçları, kahve kökenleri ve mağaza hikâyeleri.' }))
</script>

<template>
  <div class="container page">
    <BreadcrumbNav :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Blog' }]" />
    <BaseHeading :level="1" size="sm" tone="ink">Blog</BaseHeading>
    <StatusMessage v-if="error" icon="alert" title="Yazılar yüklenemedi" action-label="Yeniden dene" @action="refresh()" />
    <StatusMessage v-else-if="!posts.length" icon="info" title="Henüz yazı yok" />
    <template v-else>
      <h2>Son Yazılar</h2>
      <ul class="latest"><li v-for="(post, index) in posts.slice(0, 3)" :key="post.slug"><MediaCard :image="post.image" :title="post.title" :text="post.excerpt" :horizontal="index > 0" :to="`/blog/${post.slug}`" /></li></ul>
      <h2>Tüm Yazılar</h2>
      <ul class="card-grid"><li v-for="post in posts" :key="post.slug"><MediaCard :image="post.image" :title="post.title" :text="post.excerpt" :to="`/blog/${post.slug}`" /></li></ul>
    </template>
  </div>
</template>

<style scoped>
h2 { font-size: 24px; font-weight: 600; line-height: 36px; }
.latest { display: grid; gap: 24px; margin-bottom: 24px; }
.latest li > * { height: 100%; }
@media (min-width: 1024px) {
  h2 { font-size: 30px; }
  .latest { grid-template-columns: 1fr 1fr; }
  .latest li:first-child { grid-row: span 2; }
}
</style>
