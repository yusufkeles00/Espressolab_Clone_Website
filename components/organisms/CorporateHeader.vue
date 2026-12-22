<script setup lang="ts">
const ui = useUiStore()
const route = useRoute()
const toast = useToast()
const isDiscover = computed(() => route.path.startsWith('/blog/') || discoverLinks.some((link) => route.path.startsWith(link.to)))
</script>

<template>
  <header class="header">
    <div class="container header__inner">
      <NuxtLink to="/" class="header__logo" aria-label="Ana sayfa"><BaseLogo /></NuxtLink>
      <nav class="header__nav" aria-label="Ana menü">
        <NuxtLink v-for="link in corporateLinks" :key="link.to" :to="link.to" active-class="is-active">{{ link.label }}</NuxtLink>
        <div class="header__discover">
          <button type="button" :class="{ 'is-active': isDiscover }" aria-haspopup="true">KEŞFET <BaseIcon name="chevron-down" :size="18" /></button>
          <ul><li v-for="link in discoverLinks" :key="link.to"><NuxtLink :to="link.to">{{ link.label }}</NuxtLink></li></ul>
        </div>
      </nav>
      <div class="header__actions">
        <BaseButton to="/alisveris" class="header__shop">Online Mağaza</BaseButton>
        <LanguageSwitch @unavailable="toast.info('İngilizce çeviri bu sürümde yok.')" />
      </div>
      <button type="button" class="header__menu" aria-label="Menüyü aç" @click="ui.open('mobile-menu')"><BaseIcon name="menu" :size="28" /></button>
    </div>
  </header>
</template>

<style scoped>
.header { position: sticky; top: var(--announcement-h); z-index: 30; border-bottom: 1px solid var(--line); background: rgb(255 255 255 / 65%); backdrop-filter: blur(18px); }
.header__inner { position: relative; display: flex; align-items: center; justify-content: center; min-height: 60px; }
.header__menu { position: absolute; right: 12px; display: grid; place-items: center; width: 40px; height: 40px; }
.header__nav, .header__actions { display: none; }
@media (min-width: 1024px) {
  .header__inner { justify-content: flex-start; gap: 24px; min-height: 97px; }
  .header__menu { display: none; }
  .header__nav { display: flex; align-items: center; gap: 24px; margin-left: 24px; font-size: 16px; font-weight: 500; line-height: 24px; }
  .header__nav > a, .header__discover > button { display: inline-flex; align-items: center; gap: 6px; padding-block: 2px 4px; border-bottom: 2px solid transparent; white-space: nowrap; transition: color 0.15s; }
  .header__nav > a:hover, .header__discover > button:hover { color: var(--red); }
  .header__nav .is-active { border-color: var(--red); color: var(--red); }
  .header__actions { display: flex; align-items: center; gap: 16px; margin-left: auto; }
  .header__shop { min-height: 32px; padding-block: 5px; }
}
@media (min-width: 1024px) and (max-width: 1279px) { .header__nav { gap: 14px; margin-left: 0; font-size: 14px; } .header__inner { gap: 14px; } }
.header__discover { position: relative; }
.header__discover ul { position: absolute; left: 0; top: 100%; width: 256px; border: 1px solid var(--line); border-radius: 8px; background: #fff; box-shadow: var(--shadow); opacity: 0; visibility: hidden; transition: opacity 0.18s, visibility 0.18s; }
.header__discover:hover ul, .header__discover:focus-within ul { opacity: 1; visibility: visible; }
.header__discover li + li { border-top: 1px solid var(--line-soft); }
.header__discover li a { display: block; padding: 12px 24px; }
.header__discover li a:hover { color: var(--red); }
</style>
