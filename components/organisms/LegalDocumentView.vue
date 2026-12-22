<script setup lang="ts">
import type { LegalDocument } from '~/types'

const props = defineProps<{ document: LegalDocument }>()
usePageSeo(() => ({ title: props.document.title, description: props.document.description }))
</script>

<template>
  <div class="container legal">
    <BreadcrumbNav :items="[{ label: 'Ana Sayfa', to: '/' }, { label: document.title }]" />
    <h1>{{ document.title }}</h1>
    <p>Bu metin ders projesi için yazılmış bir örnektir, hukuki geçerliliği yoktur. Güncelleme: {{ formatDate(document.updatedAt) }}</p>
    <section v-for="(section, index) in document.sections" :key="section.heading">
      <h2>{{ index + 1 }}. {{ section.heading }}</h2>
      <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>
    </section>
  </div>
</template>

<style scoped>
.legal { --container: 1168px; display: flex; flex-direction: column; gap: 24px; padding-block: 24px 64px; }
.legal h1 { font-size: 24px; font-weight: 700; line-height: 32px; }
.legal h2 { font-size: 16px; font-weight: 700; }
.legal section { display: flex; flex-direction: column; gap: 12px; }
</style>
