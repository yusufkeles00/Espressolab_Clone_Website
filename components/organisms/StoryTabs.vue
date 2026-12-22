<script setup lang="ts">
export interface Story {
  id: string
  label: string
  image: string
  text: string
}

/** Büyük görsel + metin; alttaki küçük görseller ve ok ile değişir. */
const props = defineProps<{ stories: Story[] }>()
const index = ref(0)
const active = computed(() => props.stories[index.value])
const next = (): void => { index.value = (index.value + 1) % props.stories.length }
</script>

<template>
  <div v-if="active" class="stories">
    <div class="stories__panel">
      <BaseImage :src="active.image" :alt="active.label" fit="cover" ratio="624 / 580" />
      <div class="stories__text" aria-live="polite"><p>{{ active.text }}</p></div>
      <button type="button" class="stories__next" aria-label="Sonraki hikâye" @click="next"><BaseIcon name="chevron-right" /></button>
    </div>
    <ul class="stories__thumbs">
      <li v-for="(story, i) in stories" :key="story.id"><button type="button" :aria-pressed="i === index" :aria-label="story.label" @click="index = i"><BaseImage :src="story.image" alt="" fit="cover" ratio="409 / 115" /></button></li>
    </ul>
  </div>
</template>

<style scoped>
.stories__panel { position: relative; display: grid; border: 1px solid var(--line); border-radius: var(--radius); background: #f2f3f5; overflow: hidden; }
.stories__text { padding: 28px 24px 36px; color: #364153; font-size: 15px; line-height: 24px; }
.stories__next { position: absolute; right: 16px; bottom: 16px; display: grid; place-items: center; width: 46px; height: 46px; border: 1px solid #d1d5dc; border-radius: 50%; background: #fff; }
.stories__thumbs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 24px; }
.stories__thumbs button { width: 100%; border: 1px solid transparent; opacity: 0.55; transition: opacity 0.2s; }
.stories__thumbs button:hover { opacity: 0.85; }
.stories__thumbs [aria-pressed='true'] { border-color: var(--red); opacity: 1; }
@media (min-width: 768px) {
  .stories__panel { grid-template-columns: 1fr 1fr; }
  .stories__text { padding: 64px; }
  .stories__next:hover { background: #f3f4f6; }
  .stories__next { top: 50%; bottom: auto; transform: translateY(-50%); }
}
</style>
