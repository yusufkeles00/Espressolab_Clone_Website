<script setup lang="ts">
import type { ApiResponse, CoffeeEvent } from '~/types'

const api = useApi()
const { data: events, error, refresh } = await usePageData('events', async () => (await api.get<ApiResponse<CoffeeEvent[]>>('/events')).data)
usePageSeo(() => ({ title: 'Etkinlikler', description: 'Demleme atölyeleri, latte art ve tadım günleri.', image: '/images/photos/barista.jpg' }))
</script>

<template>
  <div class="container page">
    <BreadcrumbNav :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Etkinlikler' }]" />
    <BaseHeading :level="1" size="sm" tone="ink">Güncel Etkinlikler</BaseHeading>
    <StatusMessage v-if="error" icon="alert" title="Etkinlikler yüklenemedi" action-label="Yeniden dene" @action="refresh()" />
    <StatusMessage v-else-if="!events?.length" icon="calendar" title="Planlanmış etkinlik yok" />
    <ul v-else class="card-grid">
      <li v-for="event in events" :key="event.slug"><MediaCard :image="event.image" :title="event.title" :text="event.summary" :to="`/kurumsal/etkinlikler/${event.slug}`" action-label="Detaylar" ratio="2 / 1" /></li>
    </ul>
  </div>
</template>
