<script setup lang="ts">
const props = defineProps<{ variant: 'corporate' | 'shop' }>()
const groups = computed(() => footerGroups[props.variant])
const social = [
  { label: 'Instagram', icon: 'photo', href: 'https://www.instagram.com/' },
  { label: 'X', icon: 'cross', href: 'https://x.com/' },
  { label: 'YouTube', icon: 'play', href: 'https://www.youtube.com/' },
] as const
</script>

<template>
  <footer class="footer">
    <div class="container">
      <NuxtLink :to="variant === 'shop' ? '/alisveris' : '/'" class="footer__logo" :aria-label="`${SITE_NAME} ana sayfa`"><BaseLogo tagline="özenle kavrulur" /></NuxtLink>
      <ul class="footer__social">
        <li v-for="item in social" :key="item.label"><a :href="item.href" target="_blank" rel="noopener" :aria-label="item.label"><BaseIcon :name="item.icon" :size="24" /></a></li>
      </ul>
      <div class="footer__columns">
        <nav v-for="group in groups" :key="group.title" :aria-label="group.title">
          <h2>{{ group.title }}</h2>
          <ul><li v-for="link in group.links" :key="link.to"><NuxtLink :to="link.to">{{ link.label }}</NuxtLink></li></ul>
        </nav>
        <address>
          <p><BaseIcon name="pin" :size="16" />{{ SITE_CONTACT.address }}, {{ SITE_CONTACT.city }}</p>
          <p><BaseIcon name="phone" :size="16" />{{ SITE_CONTACT.phone }}</p>
          <p><BaseIcon name="mail" :size="16" />{{ SITE_CONTACT.email }}</p>
        </address>
      </div>
      <div class="footer__copy">
        <p>COPYRIGHT © 2026 {{ SITE_NAME.toLocaleUpperCase('tr') }}</p>
        <p class="footer__notice" role="note"><BaseIcon name="info" :size="16" />{{ SITE_NOTICE }}</p>
      </div>
    </div>
    <p v-if="variant === 'shop'" class="footer__payment"><BaseIcon name="card" :size="22" />Ödeme adımı simülasyondur, kart bilgisi kaydedilmez.</p>
  </footer>
</template>

<style scoped>
.footer { background: #f2f2f2; color: #1e2939; font-size: 14px; line-height: 20px; }
.footer .container { padding-top: 48px; }
.footer__logo { display: inline-block; }
.footer__social { display: flex; gap: 16px; margin-block: 14px 64px; }
.footer__social a:hover { color: var(--red); }
.footer__columns { display: grid; grid-template-columns: 1fr 1fr; gap: 28px 24px; margin-inline: -16px; padding: 24px 16px 56px; border-block: 1px solid #d9dadd; }
.footer h2 { margin-bottom: 8px; font-size: 12px; font-weight: 500; line-height: 16px; }
.footer nav li { font-size: 12px; line-height: 16px; }
.footer nav a { display: inline-block; padding-bottom: 8px; }
.footer nav a:hover { text-decoration: underline; }
.footer address { grid-column: 1 / -1; display: flex; flex-direction: column; gap: 8px; font-style: normal; }
.footer address p { display: flex; gap: 8px; }
.footer address svg { margin-top: 2px; }
.footer__copy { display: flex; flex-direction: column; gap: 12px; padding-block: 24px 48px; font-size: 12px; line-height: 16px; }
.footer__notice { display: flex; gap: 8px; color: #4a5565; }
.footer__notice svg { flex: none; }
.footer__payment { display: flex; align-items: center; justify-content: center; gap: 10px; min-height: 57px; padding: 8px 16px; background: #fbfbfb; color: var(--slate); font-size: 12px; }
@media (min-width: 1024px) {
  .footer__columns { grid-template-columns: repeat(4, 163px) 1fr; }
  .footer address { grid-column: 5; justify-self: end; width: 286px; }
}
</style>
