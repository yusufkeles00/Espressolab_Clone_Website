<script setup lang="ts">
import type { ArticleSection } from '~/types'

/** Uzun rehber yazısı: kapalıyken 256 piksel görünür, düğmeyle açılır. */
defineProps<{ sections: ArticleSection[] }>()
const isOpen = ref(false)
const id = useId()
const content = useTemplateRef<HTMLElement>('content')
const maxHeight = ref('256px')

const toggle = (): void => {
  const element = content.value
  if (!element) return
  isOpen.value = !isOpen.value
  // Animasyon için gerçek yükseklik gerekir; kapanırken "none" değerinden başlayamaz.
  maxHeight.value = `${element.scrollHeight}px`
  if (!isOpen.value) requestAnimationFrame(() => requestAnimationFrame(() => { maxHeight.value = '256px' }))
}
const release = (): void => { if (isOpen.value) maxHeight.value = 'none' }
</script>

<template>
  <section class="guide">
    <div :id="id" ref="content" class="guide__content" :style="{ maxHeight }" @transitionend="release">
      <div v-for="(section, index) in sections" :key="index" class="guide__section">
        <h2 v-if="section.heading">{{ section.heading }}</h2>
        <!-- "Başlık:: açıklama" biçimindeki satırlarda ilk bölüm kalın yazılır -->
        <template v-for="paragraph in section.paragraphs" :key="paragraph">
          <p v-if="paragraph.includes('::')"><strong>{{ paragraph.split('::')[0] }}:</strong>{{ paragraph.split('::')[1] }}</p>
          <p v-else>{{ paragraph }}</p>
        </template>
      </div>
    </div>
    <button type="button" class="guide__toggle" :aria-expanded="isOpen" :aria-controls="id" @click="toggle">
      {{ isOpen ? 'Daha Az Görüntüle' : 'Tümünü Görüntüle' }}<BaseIcon name="chevron-down" :size="18" />
    </button>
  </section>
</template>

<style scoped>
.guide { padding-block: 16px; border-top: 1px solid var(--line); }
.guide__content { overflow: hidden; transition: max-height 0.5s ease-in-out; }
.guide__section { margin-bottom: 24px; }
.guide h2 { font-size: 16px; font-weight: 700; line-height: 24px; }
.guide p { line-height: 24px; }
.guide__toggle { display: flex; align-items: center; gap: 12px; min-height: 42px; margin: 24px auto 0; padding: 8px 16px; border: 1px solid #272727; border-radius: var(--radius-full); font-size: 14px; }
.guide__toggle:hover { background: var(--red); border-color: var(--red); color: #fff; }
.guide__toggle svg { transition: transform 0.3s; }
.guide__toggle[aria-expanded='true'] svg { transform: rotate(180deg); }
@media (min-width: 768px) { .guide { padding-block: 48px; } }
</style>
