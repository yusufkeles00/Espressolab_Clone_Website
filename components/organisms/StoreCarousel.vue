<script setup lang="ts">
/** Tam genişlikte mağaza fotoğrafları; kaydırarak veya noktalarla gezilir. */
const props = defineProps<{ slides: { image: string; name: string }[] }>()
const track = useTemplateRef<HTMLUListElement>('track')
const index = ref(0)

const onScroll = (): void => {
  const element = track.value
  if (element) index.value = Math.round(element.scrollLeft / element.clientWidth)
}
const go = (i: number): void => {
  const element = track.value
  element?.scrollTo({ left: ((i + props.slides.length) % props.slides.length) * element.clientWidth, behavior: 'smooth' })
}
</script>

<template>
  <section class="store-carousel" aria-roledescription="carousel" aria-label="Mağazalarımız">
    <div class="store-carousel__view">
      <ul ref="track" class="store-carousel__track" @scroll.passive="onScroll">
        <li v-for="slide in slides" :key="slide.name"><BaseImage :src="slide.image" :alt="slide.name" fit="cover" ratio="auto" /></li>
      </ul>
      <NuxtLink to="/kurumsal/magazalar" class="store-carousel__label"><BaseIcon name="pin" :size="20" />{{ slides[index]?.name }}</NuxtLink>
    </div>
    <div class="store-carousel__dots"><button v-for="(slide, i) in slides" :key="slide.name" type="button" :class="{ 'is-active': i === index }" :aria-label="slide.name" :aria-current="i === index || undefined" @click="go(i)" /></div>
    <BaseButton variant="dark-outline" to="/kurumsal/magazalar">Tüm Mağazaları Görüntüle</BaseButton>
  </section>
</template>

<style scoped>
.store-carousel { display: flex; flex-direction: column; align-items: center; gap: 12px; }
.store-carousel__view { position: relative; width: 100%; }
.store-carousel__track { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; }
.store-carousel__track li { flex: 0 0 100%; height: clamp(260px, 44vw, 632px); scroll-snap-align: start; }
.store-carousel__track :deep(.image) { height: 100%; }
.store-carousel__label { position: absolute; bottom: 40px; left: 50%; display: flex; align-items: center; gap: 10px; min-height: 40px; padding: 6px 16px; border-radius: 40px; background: rgb(255 255 255 / 80%); white-space: nowrap; transform: translateX(-50%); }
.store-carousel__dots { display: flex; gap: 6px; }
.store-carousel__dots button { width: 18px; height: 18px; background: radial-gradient(circle, #cfcfd3 4px, transparent 4.5px); }
.store-carousel__dots button.is-active { background: radial-gradient(circle, var(--red) 4px, transparent 4.5px); }
</style>
