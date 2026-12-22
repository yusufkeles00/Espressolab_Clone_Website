<script setup lang="ts">
/** caption: mağaza üst alanındaki "Online Mağaza"; tagline: alt bilgideki slogan */
defineProps<{ caption?: string; tagline?: string }>()
</script>

<template>
  <span class="logo" :class="{ 'logo--large': tagline }">
    <svg viewBox="0 0 24 24" class="logo__mark" aria-hidden="true">
      <g transform="translate(12 12) rotate(28)"><ellipse rx="7" ry="10.5" fill="var(--red)" /><path d="M0-10.5C5-4-5 4 0 10.5" fill="none" stroke="#fff" stroke-width="1.7" /></g>
    </svg>
    <span class="logo__text">{{ SITE_NAME }}<small v-if="caption">{{ caption }}</small><em v-if="tagline">{{ tagline }}</em></span>
  </span>
</template>

<style scoped>
.logo { display: inline-flex; align-items: center; gap: 6px; }
.logo__mark { width: 24px; height: 24px; flex: none; }
.logo__text { font-family: var(--font-display); font-size: 27px; line-height: 0.92; letter-spacing: 0.02em; text-transform: uppercase; white-space: nowrap; }
.logo__text small { display: block; margin-top: 1px; color: var(--red); font-size: 11px; letter-spacing: 0; text-align: right; }
.logo__text em { display: block; margin-top: 4px; font: italic 400 12px Georgia, serif; letter-spacing: 0.12em; text-align: center; text-transform: none; }
.logo--large .logo__text { font-size: 50px; }
.logo--large .logo__mark { width: 46px; height: 46px; }
@media (min-width: 1024px) {
  .logo:not(.logo--large) .logo__mark { width: 38px; height: 38px; }
  .logo:not(.logo--large) .logo__text { font-size: 42px; }
  .logo__text small { font-size: 15px; }
}
</style>
