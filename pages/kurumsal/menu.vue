<script setup lang="ts">
import type { ApiResponse, MenuItem } from '~/types'

const api = useApi()
const { data: items, error, refresh } = await usePageData('menu', async () => (await api.get<ApiResponse<MenuItem[]>>('/menu')).data)
const active = ref<string>('sicak')
const visible = computed(() => items.value?.filter((item) => item.group === active.value) ?? [])
usePageSeo(() => ({ title: 'Menü', description: 'Sıcak ve soğuk içecekler, sandviçler, tatlılar ve alerjen bilgileri.' }))
</script>

<template>
  <div class="container page">
    <BreadcrumbNav :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Menü' }]" />
    <BaseHeading :level="1" size="sm" tone="ink">Menü</BaseHeading>
    <StatusMessage v-if="error" icon="alert" title="Menü yüklenemedi" action-label="Yeniden dene" @action="refresh()" />
    <template v-else>
      <div class="menu__top"><ContentTabs v-model="active" :tabs="menuGroups" pill /><BaseButton variant="outline" to="/kurumsal/alerjen-tablosu" class="menu__allergens"><BaseIcon name="info" :size="20" />Alerjen Tablosu</BaseButton></div>
      <ul class="menu">
        <li v-for="item in visible" :key="item.id"><BaseImage :src="item.image" alt="" fit="cover" /><h2>{{ item.name }}</h2></li>
      </ul>
    </template>
  </div>
</template>

<style scoped>
.menu__top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 8px; }
.menu__allergens { min-height: 47px; }
.menu { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
.menu li { position: relative; border-radius: 14px; overflow: hidden; }
/* İsim şeridi, üzerine gelince görselin tamamını kaplar */
.menu h2 { position: absolute; inset: auto 0 0; display: grid; place-items: center; height: 52px; padding: 8px; background: rgb(255 255 255 / 50%); backdrop-filter: blur(8px); font-size: 14px; font-weight: 600; text-align: center; transition: height 0.35s var(--ease); }
.menu li:hover h2 { height: 100%; }
@media (min-width: 1024px) { .menu { grid-template-columns: repeat(4, 1fr); gap: 24px; } }
</style>
