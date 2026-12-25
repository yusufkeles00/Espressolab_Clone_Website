<script setup lang="ts">
import type { IconName } from '~/utils/icons'

const ui = useUiStore()
const auth = useAuthStore()
const accountLinks = computed<{ label: string; to: string; icon: IconName }[]>(() => [
  auth.isSignedIn ? { label: 'Hesabım', to: '/hesabim', icon: 'user' } : { label: 'Giriş Yap / Üye Ol', to: '/giris-yap', icon: 'user' },
  { label: 'Favorilerim', to: '/hesabim/favorilerim', icon: 'heart' },
  { label: 'Sepetim', to: '/alisveris/sepetim', icon: 'cart' },
])
const groups = [
  { title: 'Kurumsal', links: [{ label: 'ANA SAYFA', to: '/' }, ...corporateLinks] },
  { title: 'Keşfet', links: discoverLinks },
  { title: 'Online Mağaza', links: [{ label: 'Mağaza Ana Sayfası', to: '/alisveris' }, ...(footerGroups.shop[1]?.links ?? [])] },
]
</script>

<template>
  <AppDialog :open="ui.overlay === 'mobile-menu'" title="Menü" side="left" @close="ui.close()">
    <ul class="menu__account"><li v-for="link in accountLinks" :key="link.to"><NuxtLink :to="link.to"><BaseIcon :name="link.icon" />{{ link.label }}</NuxtLink></li></ul>
    <nav v-for="group in groups" :key="group.title" class="menu__group" :aria-label="group.title">
      <h3>{{ group.title }}</h3>
      <ul><li v-for="link in group.links" :key="link.to"><NuxtLink :to="link.to">{{ link.label }}</NuxtLink></li></ul>
    </nav>
  </AppDialog>
</template>

<style scoped>
.menu__account { padding-bottom: 12px; border-bottom: 1px solid var(--line); }
.menu__account a { display: flex; align-items: center; gap: 12px; }
.menu__group { padding-top: 18px; }
.menu__group h3 { color: var(--red); font-size: 13px; font-weight: 700; }
a { display: block; padding: 10px 0; font-size: 16px; }
a:hover { color: var(--red); }
</style>
