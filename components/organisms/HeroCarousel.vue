<script setup lang="ts">
import type { Banner } from '~/types'

const props = defineProps<{ banners: Banner[]; fullWidth?: boolean }>()
const index = ref(0)
const go = (next: number): void => { index.value = (next + props.banners.length) % props.banners.length }
const autoplay = useAutoplay(() => go(index.value + 1), 6000)
</script>

<template>
  <section
    v-if="banners.length" class="hero" :class="{ 'hero--full': fullWidth }" aria-roledescription="carousel" aria-label="Öne çıkanlar"
    v-on="autoplay"
  >
    <div class="hero__viewport">
      <NuxtLink
        v-for="(banner, i) in banners" :key="banner.id" :to="banner.to" class="hero__slide" :class="{ 'is-active': i === index }"
        :style="{ '--bg': banner.background, '--accent': banner.accent }" :tabindex="i === index ? 0 : -1" :aria-hidden="i !== index"
      >
        <img :src="banner.image" alt="" :loading="i === 0 ? 'eager' : 'lazy'">
        <span class="hero__text">
          <span v-if="banner.eyebrow" class="hero__eyebrow">{{ banner.eyebrow }}</span>
          <strong>{{ banner.title }}</strong>
          <span v-if="banner.couponCode" class="hero__code">İndirim Kodu <b>{{ banner.couponCode }}</b></span>
          <span v-if="banner.note" class="hero__note">{{ banner.note }}</span>
        </span>
      </NuxtLink>
    </div>
    <template v-if="banners.length > 1">
      <button type="button" class="hero__arrow hero__arrow--prev" aria-label="Önceki" @click="go(index - 1)"><BaseIcon name="chevron-left" /></button>
      <button type="button" class="hero__arrow hero__arrow--next" aria-label="Sonraki" @click="go(index + 1)"><BaseIcon name="chevron-right" /></button>
      <div class="hero__dots">
        <button v-for="(banner, i) in banners" :key="banner.id" type="button" :class="{ 'is-active': i === index }" :aria-label="`${i + 1}. slayt`" :aria-current="i === index || undefined" @click="go(i)" />
      </div>
    </template>
  </section>
</template>

<style scoped>
.hero { position: relative; }
.hero__viewport { position: relative; aspect-ratio: 2 / 1; border-radius: 16px; overflow: hidden; }
.hero--full .hero__viewport { aspect-ratio: 1.5 / 1; border-radius: 0; }
.hero__slide { position: absolute; inset: 0; background: var(--bg); color: var(--accent); opacity: 0; visibility: hidden; transition: opacity 0.6s, visibility 0.6s; }
.hero__slide.is-active { opacity: 1; visibility: visible; }
.hero__slide img { width: 100%; height: 100%; object-fit: cover; object-position: center; }
.hero__slide::after { content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, var(--bg) 42%, transparent 82%); }
.hero__text { position: absolute; z-index: 1; inset: 0 auto 0 0; display: flex; flex-direction: column; justify-content: center; align-items: flex-start; gap: 6px; width: 58%; padding-left: 9%; }
.hero--full .hero__text { padding-left: 17%; }
.hero__eyebrow { display: none; }
.hero:not(.hero--full) .hero__text { padding-bottom: 20px; }
.hero__text strong { font-size: clamp(20px, 4vw, 46px); font-weight: 500; line-height: 1.12; letter-spacing: -0.01em; text-wrap: balance; }
.hero__code { padding: 5px 12px; border: 1px solid currentcolor; border-radius: 8px; font-size: 12px; }
.hero__code b { margin-left: 6px; }
.hero__note { display: none; font-size: 14px; }
.hero__arrow { position: absolute; z-index: 2; top: 50%; display: grid; place-items: center; width: 36px; height: 36px; border: 3px solid #fff; border-radius: 50%; background: var(--surface-3); color: var(--red); transform: translateY(-50%); }
.hero__arrow--prev { left: -10px; }
.hero__arrow--next { right: -10px; }
.hero--full .hero__arrow { border: 0; background: rgb(255 255 255 / 35%); color: #fff; }
.hero--full .hero__arrow--prev { left: 24px; }
.hero--full .hero__arrow--next { right: 24px; }
.hero__dots { position: absolute; z-index: 2; bottom: 8px; left: 50%; display: flex; transform: translateX(-50%); }
.hero__dots button { width: 18px; height: 24px; background: radial-gradient(circle, #c9c9cd 5px, transparent 5.5px); }
.hero__dots button.is-active { background: radial-gradient(circle, #e30d0d 5px, transparent 5.5px); }
@media (min-width: 768px) {
  .hero__viewport { aspect-ratio: 1168 / 448; }
  .hero--full .hero__viewport { aspect-ratio: 1440 / 640; }
  .hero__text { gap: 14px; width: 50%; }
  .hero--full .hero__text { width: 46%; padding-left: 10%; }
  .hero__slide::after { background: linear-gradient(90deg, var(--bg) 22%, transparent 68%); }
  .hero:not(.hero--full) .hero__text { padding-bottom: 0; }
  .hero__eyebrow { display: block; font-size: 18px; }
  .hero__code { padding: 9px 18px; font-size: 18px; }
  .hero__note { display: block; }
}
@media (min-width: 1024px) {
  .hero__arrow { width: 56px; height: 56px; border-width: 5px; }
  .hero__arrow--prev { left: -28px; }
  .hero__arrow--next { right: -28px; }
  .hero--full .hero__arrow { width: 40px; height: 40px; }
}
</style>
