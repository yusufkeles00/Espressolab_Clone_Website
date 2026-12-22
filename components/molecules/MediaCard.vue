<script setup lang="ts">
/** Kampanya, blog ve etkinlik kartlarının ortak iskeleti */
withDefaults(defineProps<{ image: string; title: string; text: string; meta?: string; to?: string; actionLabel?: string; horizontal?: boolean; ratio?: string }>(), { ratio: '16 / 9' })
</script>

<template>
  <article class="media-card" :class="{ 'media-card--horizontal': horizontal }">
    <div class="media-card__image"><BaseImage :src="image" alt="" fit="cover" :ratio="ratio" /></div>
    <div class="media-card__body">
      <p v-if="meta" class="media-card__meta">{{ meta }}</p>
      <h3>{{ title }}</h3>
      <p class="media-card__text">{{ text }}</p>
      <slot />
      <BaseButton v-if="to" variant="dark-outline" size="sm" :to="to">{{ actionLabel ?? 'Devamını Oku' }}<span class="sr-only">: {{ title }}</span></BaseButton>
    </div>
  </article>
</template>

<style scoped>
.media-card { display: flex; flex-direction: column; border: 1px solid var(--line); border-radius: 14px; background: #fff; overflow: hidden; transition: box-shadow 0.25s; }
.media-card:hover { box-shadow: 0 4px 10px rgb(0 0 0 / 10%); }
.media-card__body { display: flex; flex: 1; flex-direction: column; align-items: flex-start; padding: 32px 16px 16px; }
.media-card__meta { margin-bottom: 12px; color: var(--red); font-size: 14px; font-weight: 600; line-height: 21px; }
.media-card h3 { margin-bottom: 4px; font-size: 18px; font-weight: 600; line-height: 28px; }
.media-card__text { display: -webkit-box; overflow: hidden; margin-bottom: 16px; color: #4a5565; font-size: 14px; line-height: 20px; -webkit-box-orient: vertical; -webkit-line-clamp: 3; }
.media-card__body > :deep(.button) { margin-top: auto; border-radius: 30px; font-weight: 600; }
@media (min-width: 768px) {
  .media-card--horizontal { flex-direction: row; min-height: 253px; }
  .media-card--horizontal .media-card__image { flex: 0 0 50%; }
  .media-card--horizontal :deep(.image) { height: 100%; }
}
</style>
