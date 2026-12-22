<script setup lang="ts">
import type { ApiResponse, CoffeeEvent } from '~/types'

const slug = useRouteParam('slug')
const api = useApi()
const toast = useToast()
const { data: event, error, refresh } = await usePageData(() => `event:${slug.value}`, async () => (await api.get<ApiResponse<CoffeeEvent>>(`/events/${slug.value}`)).data)
const isReserved = ref(false)
const reserve = (): void => {
  isReserved.value = true
  toast.success('Demo kaydın alındı.')
}
usePageSeo(() => ({ title: event.value?.title ?? 'Etkinlik', description: event.value?.summary ?? '', image: event.value?.image }))
</script>

<template>
  <div>
    <StatusMessage v-if="error || !event" icon="alert" title="Etkinlik yüklenemedi" action-label="Yeniden dene" @action="refresh()" />
    <ArticleLayout v-else :title="event.title" :image="event.image" :crumbs="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Etkinlikler', to: '/kurumsal/etkinlikler' }, { label: event.title }]">
      <p v-for="paragraph in event.body" :key="paragraph">{{ paragraph }}</p>
      <dl class="facts">
        <div><dt>Tarih</dt><dd>{{ formatDate(event.date) }}, {{ formatTime(event.date) }}</dd></div>
        <div><dt>Yer</dt><dd>{{ event.storeName }}</dd></div>
        <div><dt>Süre</dt><dd>{{ event.durationMinutes }} dakika</dd></div>
        <div><dt>Kontenjan</dt><dd>{{ event.capacity }} kişi</dd></div>
        <div><dt>Ücret</dt><dd>{{ event.price ? formatPrice(event.price) : 'Ücretsiz' }}</dd></div>
      </dl>
      <BaseButton :disabled="isReserved" @click="reserve">{{ isReserved ? 'Kaydın alındı' : 'Yerini Ayır' }}</BaseButton>
    </ArticleLayout>
  </div>
</template>

<style scoped>
.facts { font-size: 14px; }
.facts div { display: flex; gap: 6px; }
.facts dt { color: #101828; font-weight: 600; }
.facts dt::after { content: ' :'; }
</style>
