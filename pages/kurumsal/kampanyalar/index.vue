<script setup lang="ts">
import type { ApiResponse, Campaign } from '~/types'

const api = useApi()
const { data: campaigns, error, refresh } = await usePageData('campaigns', async () => (await api.get<ApiResponse<Campaign[]>>('/campaigns')).data)
usePageSeo(() => ({ title: 'Kampanyalar', description: 'Online mağaza ve mağazalardaki güncel kampanyalar.' }))
</script>

<template>
  <div class="container page">
    <BreadcrumbNav :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Kampanyalar' }]" />
    <BaseHeading :level="1" size="sm" tone="ink">Güncel Kampanyalar</BaseHeading>
    <StatusMessage v-if="error" icon="alert" title="Kampanyalar yüklenemedi" action-label="Yeniden dene" @action="refresh()" />
    <StatusMessage v-else-if="!campaigns?.length" icon="gift" title="Şu an açık kampanya yok" />
    <ul v-else class="card-grid">
      <li v-for="campaign in campaigns" :key="campaign.slug">
        <MediaCard :image="campaign.image" :title="campaign.title" :text="campaign.summary" :meta="`${formatDate(campaign.startsAt)} - ${formatDate(campaign.endsAt)}`" :to="`/kurumsal/kampanyalar/${campaign.slug}`" action-label="Kampanyayı incele" ratio="2 / 1" />
      </li>
    </ul>
  </div>
</template>
