<script setup lang="ts">
import type { ApiResponse, Store } from '~/types'

const slug = useRouteParam('slug')
const api = useApi()
const { data: store, error, refresh } = await usePageData(() => `store:${slug.value}`, async () => (await api.get<ApiResponse<Store>>(`/stores/${slug.value}`)).data)

const now = useNow()
const status = computed(() => (now.value && store.value ? storeStatus(store.value.hours, now.value) : null))
const directions = computed(() => `https://www.google.com/maps/dir/?api=1&destination=${store.value?.lat},${store.value?.lng}`)
const points = computed(() => (store.value ? [{ id: store.value.slug, name: store.value.name, lat: store.value.lat, lng: store.value.lng }] : []))
usePageSeo(() => ({ title: store.value?.name ?? 'Mağaza', description: store.value ? `${store.value.name}: ${store.value.address}` : '' }))
</script>

<template>
  <div class="container page">
    <StatusMessage v-if="error || !store" icon="alert" title="Mağaza yüklenemedi" action-label="Yeniden dene" @action="refresh()" />
    <template v-else>
      <BreadcrumbNav :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Mağazalar', to: '/kurumsal/magazalar' }, { label: store.name }]" />
      <BaseHeading :level="1" size="sm" tone="ink">{{ store.name }}</BaseHeading>
      <div class="store">
        <div class="store__info">
          <section>
            <p class="store__address"><BaseIcon name="pin" :size="20" />{{ store.address }}</p>
            <a :href="directions" target="_blank" rel="noopener" class="store__route"><BaseIcon name="route" :size="18" />Yol Tarifi</a>
          </section>
          <section>
            <h2>Çalışma Saatleri <span v-if="status" class="store__state" :class="{ 'is-closed': !status.isOpen }">{{ status.isOpen ? 'Açık' : 'Kapalı' }}</span></h2>
            <dl><div v-for="(hours, index) in store.hours" :key="index" :class="{ 'is-today': status?.dayIndex === index }"><dt>{{ status?.dayIndex === index ? 'Bugün' : weekDays[index] }}</dt><dd>{{ hours.opens }} - {{ hours.closes }}</dd></div></dl>
          </section>
          <section v-if="store.features.length"><h2>Özellikler</h2><ul><li v-for="feature in store.features" :key="feature"><BaseIcon name="check" :size="18" />{{ feature }}</li></ul></section>
          <section v-if="store.delivery.length"><h2>Teslimat Yöntemleri</h2><ul><li v-for="method in store.delivery" :key="method"><BaseIcon name="truck" :size="18" />{{ method }}</li></ul></section>
        </div>
        <div class="store__map"><StoreMap :points="points" :label="`${store.name} haritası`" /></div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.store { display: grid; gap: 24px; }
.store__info { display: flex; flex-direction: column; gap: 24px; font-size: 14px; }
.store__info section { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; padding-bottom: 24px; border-bottom: 1px solid var(--line); }
.store__info section:last-child { border: 0; }
.store__address { display: flex; gap: 8px; }
.store__address svg { color: var(--red); }
.store__route { display: inline-flex; align-items: center; gap: 8px; min-height: 38px; padding: 8px 20px; border-radius: 30px; background: var(--red); color: #fff; font-weight: 600; }
.store__route:hover { background: var(--red-dark); }
.store h2 { display: flex; align-items: center; gap: 10px; font-size: 16px; font-weight: 600; }
.store__state { padding: 2px 10px; border-radius: 20px; background: #dcfce7; color: #01622f; font-size: 12px; }
.store__state.is-closed { background: var(--red-soft); color: var(--red); }
.store dl { width: 100%; max-width: 320px; }
.store dl > div { display: flex; justify-content: space-between; padding-block: 5px; color: #4a5565; }
.store dl .is-today { color: var(--ink); font-weight: 700; }
.store ul { display: flex; flex-wrap: wrap; gap: 8px 20px; }
.store li { display: flex; align-items: center; gap: 6px; }
.store li svg { color: var(--red); }
.store__map { height: 420px; }
@media (min-width: 1024px) { .store { grid-template-columns: 477px 1fr; gap: 32px; } .store__map { height: 560px; } }
</style>
