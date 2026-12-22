<script setup lang="ts">
import type { ApiResponse, StoreListing } from '~/types'

const api = useApi()
const q = ref('')
const country = ref('')
const city = ref('')
const district = ref('')
const debouncedQ = useDebounce(q, 250)
const { data, status, error, refresh } = await usePageData(
  () => `stores:${debouncedQ.value}:${country.value}:${city.value}:${district.value}`,
  async () => (await api.get<ApiResponse<StoreListing>>('/stores', {
    q: debouncedQ.value || undefined, country: country.value || undefined, city: city.value || undefined, district: district.value || undefined,
  })).data,
)
// Anahtar değişince data kısa süre boşalır; son liste ekranda kalsın ki sayfa zıplamasın.
const listing = shallowRef(data.value)
watch(data, (value) => { if (value) listing.value = value })
usePageSeo(() => ({ title: 'Mağazalar', description: 'Sana en yakın mağazayı harita veya liste üzerinden bul.' }))
</script>

<template>
  <div class="container page">
    <BreadcrumbNav :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Mağazalar' }]" />
    <BaseHeading :level="1" size="sm" tone="ink">Mağazalar</BaseHeading>
    <StatusMessage v-if="error" icon="alert" title="Mağazalar yüklenemedi" action-label="Yeniden dene" @action="refresh()" />
    <StoreFinder v-else-if="listing" v-model:q="q" v-model:country="country" v-model:city="city" v-model:district="district" :listing="listing" :pending="status === 'pending'" />
  </div>
</template>
