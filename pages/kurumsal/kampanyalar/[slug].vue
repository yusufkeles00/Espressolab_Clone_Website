<script setup lang="ts">
import type { ApiResponse, Campaign } from '~/types'

const slug = useRouteParam('slug')
const api = useApi()
const { data: campaign, error, refresh } = await usePageData(() => `campaign:${slug.value}`, async () => (await api.get<ApiResponse<Campaign>>(`/campaigns/${slug.value}`)).data)
usePageSeo(() => ({ title: campaign.value?.title ?? 'Kampanya', description: campaign.value?.summary ?? '', image: campaign.value?.image }))
</script>

<template>
  <div>
    <StatusMessage v-if="error || !campaign" icon="alert" title="Kampanya yüklenemedi" action-label="Yeniden dene" @action="refresh()" />
    <ArticleLayout v-else :title="campaign.title" :image="campaign.image" :crumbs="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Kampanyalar', to: '/kurumsal/kampanyalar' }, { label: campaign.title }]">
      <p v-for="paragraph in campaign.body" :key="paragraph">{{ paragraph }}</p>
      <p v-if="campaign.couponCode">İndirim kodu: <b>{{ campaign.couponCode }}</b></p>
      <p class="validity">Geçerlilik Süresi : {{ formatDate(campaign.startsAt) }} - {{ formatDate(campaign.endsAt) }}</p>
    </ArticleLayout>
  </div>
</template>

<style scoped>
.validity { color: #101828; font-size: 14px; font-weight: 600; }
</style>
