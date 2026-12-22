<script setup lang="ts">
import type { ApiResponse, BlogPost } from '~/types'

const slug = useRouteParam('slug')
const api = useApi()
const { data: post, error, refresh } = await usePageData(() => `post:${slug.value}`, async () => (await api.get<ApiResponse<BlogPost>>(`/blog/${slug.value}`)).data)
usePageSeo(() => ({ title: post.value?.title ?? 'Blog', description: post.value?.excerpt ?? '', image: post.value?.image }))
</script>

<template>
  <div>
    <StatusMessage v-if="error || !post" icon="alert" title="Yazı yüklenemedi" action-label="Yeniden dene" @action="refresh()" />
    <ArticleLayout v-else :title="post.title" :image="post.image" :crumbs="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Blog', to: '/kurumsal/blog' }, { label: post.title }]">
      <template v-for="(section, index) in post.sections" :key="index">
        <h2 v-if="section.heading">{{ section.heading }}</h2>
        <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>
      </template>
    </ArticleLayout>
  </div>
</template>
