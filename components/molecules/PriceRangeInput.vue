<script setup lang="ts">
import type { PriceRange } from '~/types'

const props = defineProps<{ bounds: PriceRange; min?: number; max?: number }>()
const emit = defineEmits<{ apply: [min: number | undefined, max: number | undefined] }>()

const low = ref('')
const high = ref('')
watch(() => [props.min, props.max], () => {
  low.value = props.min ? String(props.min) : ''
  high.value = props.max ? String(props.max) : ''
}, { immediate: true })

const parse = (value: string): number | undefined => {
  const digits = value.replace(/\D/g, '')
  return digits ? Number(digits) : undefined
}
const apply = (): void => {
  const a = parse(low.value)
  const b = parse(high.value)
  // Kullanıcı sınırları ters yazarsa yer değiştirilir.
  if (a !== undefined && b !== undefined && a > b) emit('apply', b, a)
  else emit('apply', a, b)
}
</script>

<template>
  <form class="range" @submit.prevent="apply">
    <label><span class="sr-only">En az fiyat</span><BaseInput v-model="low" inputmode="numeric" :placeholder="`₺${bounds.min}`" /></label>
    <span aria-hidden="true">–</span>
    <label><span class="sr-only">En çok fiyat</span><BaseInput v-model="high" inputmode="numeric" :placeholder="`₺${bounds.max}`" /></label>
    <BaseButton type="submit" variant="dark-outline" size="sm">Uygula</BaseButton>
  </form>
</template>

<style scoped>
.range { display: grid; grid-template-columns: 1fr auto 1fr auto; align-items: center; gap: 8px; }
</style>
