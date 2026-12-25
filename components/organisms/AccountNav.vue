<script setup lang="ts">
const { auth, signOut } = useAuth()
const route = useRoute()
const links = [
  { label: 'Profilim', to: '/hesabim', icon: 'user' },
  { label: 'Siparişlerim', to: '/hesabim/siparislerim', icon: 'box' },
  { label: 'Adreslerim', to: '/hesabim/adreslerim', icon: 'pin' },
  { label: 'Favorilerim', to: '/hesabim/favorilerim', icon: 'heart' },
  { label: 'Yorumlarım', to: '/hesabim/yorumlarim', icon: 'star' },
] as const
const isActive = (to: string): boolean => (to === '/hesabim' ? route.path === to : route.path.startsWith(to))
</script>

<template>
  <nav class="account-nav" aria-label="Hesabım">
    <p class="account-nav__hello">Merhaba, <strong>{{ auth.firstName || 'misafir' }}</strong></p>
    <ul>
      <li v-for="link in links" :key="link.to">
        <NuxtLink :to="link.to" :class="{ 'is-active': isActive(link.to) }" :aria-current="isActive(link.to) ? 'page' : undefined"><BaseIcon :name="link.icon" :size="20" />{{ link.label }}</NuxtLink>
      </li>
      <li><button type="button" @click="signOut"><BaseIcon name="logout" :size="20" />Çıkış Yap</button></li>
    </ul>
  </nav>
</template>

<style scoped>
.account-nav__hello { margin-bottom: 12px; font-size: 18px; }
.account-nav ul { display: flex; gap: 8px; margin-inline: calc(var(--gutter) * -1); padding: 2px var(--gutter); overflow-x: auto; scrollbar-width: none; }
.account-nav a, .account-nav button { display: flex; align-items: center; gap: 10px; padding: 10px 16px; border: 1px solid var(--line); border-radius: 30px; font-size: 14px; font-weight: 500; white-space: nowrap; }
.account-nav a:hover, .account-nav button:hover { color: var(--red); }
.account-nav .is-active { border-color: var(--red); background: var(--red); color: #fff; }
.account-nav .is-active:hover { color: #fff; }
@media (min-width: 1024px) {
  .account-nav { position: sticky; top: 80px; height: fit-content; padding: 24px; border: 1px solid var(--line); border-radius: 14px; }
  .account-nav__hello { padding-bottom: 16px; border-bottom: 1px solid var(--line); }
  .account-nav ul { flex-direction: column; gap: 4px; margin: 0; padding: 0; }
  .account-nav a, .account-nav button { width: 100%; padding: 12px 14px; border: 0; border-radius: 10px; }
  .account-nav a:hover, .account-nav button:hover { background: var(--surface-2); }
  .account-nav .is-active:hover { background: var(--red); }
  .account-nav li:last-child { margin-top: 8px; padding-top: 8px; border-top: 1px solid var(--line); }
}
</style>
