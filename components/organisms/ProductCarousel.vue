<script setup lang="ts">
import type { Product } from '~/types'

/** mini: yatay küçük kartlar. rows: "Tüm Ürünler" bölümündeki iki satırlı kaydırma. */
const props = defineProps<{ products: Product[]; label: string; mini?: boolean; rows?: 1 | 2 }>()
const track = useTemplateRef<HTMLUListElement>('track')
const canPrev = ref(false)
const canNext = ref(false)

const update = (): void => {
  const el = track.value
  if (!el) return
  canPrev.value = el.scrollLeft > 4
  canNext.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 4
}
const scroll = (direction: number): void => track.value?.scrollBy({ left: direction * track.value.clientWidth, behavior: 'smooth' })

onMounted(() => {
  update()
  window.addEventListener('resize', update)
})
onBeforeUnmount(() => window.removeEventListener('resize', update))
watch(() => props.products, () => {
  track.value?.scrollTo({ left: 0 })
  void nextTick(update)
})
</script>

<template>
  <div class="carousel">
    <ul ref="track" class="carousel__track" :class="{ 'carousel__track--mini': mini, 'carousel__track--double': rows === 2 }" :aria-label="label" @scroll.passive="update">
      <li v-for="product in products" :key="product.id"><ProductMiniCard v-if="mini" :product="product" /><ProductCard v-else :product="product" /></li>
    </ul>
    <button v-show="canPrev" type="button" class="carousel__arrow carousel__arrow--prev" :aria-label="`${label}: geri`" @click="scroll(-1)"><BaseIcon name="chevron-left" /></button>
    <button v-show="canNext" type="button" class="carousel__arrow carousel__arrow--next" :aria-label="`${label}: ileri`" @click="scroll(1)"><BaseIcon name="chevron-right" /></button>
  </div>
</template>

<style scoped>
.carousel { position: relative; }
.carousel__track { display: grid; grid-auto-flow: column; grid-auto-columns: calc((100% - 15px) / 2); gap: 8px; margin: -4px -4px -12px; padding: 4px 4px 12px; overflow-x: auto; scroll-snap-type: x proximity; scroll-padding-left: 4px; scrollbar-width: none; }
.carousel__track li { min-width: 0; scroll-snap-align: start; }
.carousel__track--double { grid-template-rows: 1fr 1fr; gap: 16px 8px; }
.carousel__track--mini { grid-auto-columns: 286px; }
.carousel__arrow { position: absolute; top: 50%; display: none; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: #fff; color: var(--red); box-shadow: 0 2px 10px rgb(0 0 0 / 18%); transform: translateY(-50%); }
.carousel__arrow:hover { background: #e3e3e3; }
.carousel__arrow--prev { left: -20px; }
.carousel__arrow--next { right: -20px; }
@media (min-width: 768px) { .carousel__track:not(.carousel__track--mini) { grid-auto-columns: 230px; gap: 16px; } }
@media (min-width: 1024px) {
  .carousel__track:not(.carousel__track--mini) { grid-auto-columns: 266px; gap: 24px; }
  .carousel__track--double { grid-template-rows: 332px 332px; }
  .carousel__arrow { display: grid; }
}
</style>
