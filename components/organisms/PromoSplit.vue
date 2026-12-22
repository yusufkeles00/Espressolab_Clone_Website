<script setup lang="ts">
/** Yarısı renkli zeminde metin, yarısı fotoğraf olan blok. "to" verilirse bütünü bağlantıdır. */
const props = withDefaults(defineProps<{
  image: string
  title: string
  text: string
  to?: string
  tone?: 'red' | 'green' | 'gray' | 'brown' | 'brick'
  imageFirst?: boolean
}>(), { tone: 'gray', to: undefined })
const NuxtLink = resolveComponent('NuxtLink')
</script>

<template>
  <component :is="props.to ? NuxtLink : 'section'" :to="props.to" class="promo" :class="[`promo--${tone}`, { 'promo--image-first': imageFirst }]">
    <BaseImage :src="image" alt="" fit="cover" ratio="auto" class="promo__image" />
    <span class="promo__text"><BaseHeading tone="ink">{{ title }}</BaseHeading><span>{{ text }}</span></span>
  </component>
</template>

<style scoped>
.promo { display: grid; border-radius: 14px; color: #fff; line-height: 26px; overflow: hidden; }
.promo--red { background: var(--red); }
.promo--brick { background: #b12118; }
.promo--green { background: #028224; }
.promo--brown { background: #6f4e37; }
.promo--gray { background: #f2f2f2; color: #232321; }
.promo:not(.promo--gray) :deep(.heading) { color: #fff; }
a.promo { transition: opacity 0.2s; }
a.promo:hover { opacity: 0.94; }
.promo__text { display: flex; flex-direction: column; gap: 16px; padding: 28px 24px 36px; }
.promo__image { height: 240px; }
@media (min-width: 768px) {
  .promo { grid-template-columns: 626fr 590fr; min-height: 443px; }
  .promo--image-first { grid-template-columns: 590fr 626fr; }
  .promo__image { order: 1; height: 100%; min-height: 443px; }
  .promo--image-first .promo__image { order: 0; }
  .promo__text { padding: 56px 85px 56px 53px; }
  .promo--image-first .promo__text { padding: 56px 52px 56px 86px; }
}
</style>
