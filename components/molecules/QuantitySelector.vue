<script setup lang="ts">
const props = withDefaults(defineProps<{ max: number; size?: 'sm' | 'md'; label?: string; removable?: boolean }>(), { size: 'md', label: 'Adet' })
const quantity = defineModel<number>({ required: true })
const emit = defineEmits<{ remove: [] }>()
const change = (step: number): void => { quantity.value = Math.min(Math.max(1, quantity.value + step), props.max) }
</script>

<template>
  <div class="quantity" :class="`quantity--${size}`" role="group" :aria-label="label">
    <!-- Sepette adet 1 iken eksi düğmesi çöp kutusuna dönüşür -->
    <button v-if="removable && quantity === 1" type="button" aria-label="Sepetten çıkar" @click="emit('remove')"><BaseIcon name="trash" :size="16" /></button>
    <button v-else type="button" aria-label="Azalt" :disabled="quantity <= 1" @click="change(-1)"><BaseIcon name="minus" :size="16" /></button>
    <span aria-live="polite">{{ quantity }}</span>
    <button type="button" aria-label="Artır" :disabled="quantity >= max" @click="change(1)"><BaseIcon name="plus" :size="16" /></button>
  </div>
</template>

<style scoped>
.quantity { display: inline-grid; grid-template-columns: 1fr 1fr 1fr; align-items: center; border: 1px solid #d1d5dc; border-radius: 4px; font-size: 15px; font-weight: 600; text-align: center; }
.quantity--md { width: 150px; height: 56px; }
.quantity--sm { width: 96px; height: 40px; font-size: 14px; font-weight: 500; }
.quantity button { display: grid; place-items: center; height: 100%; }
.quantity button:hover:not(:disabled) { color: var(--red); }
.quantity button:disabled { color: var(--faint); cursor: not-allowed; }
</style>
