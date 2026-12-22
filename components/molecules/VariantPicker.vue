<script setup lang="ts">
import type { VariantGroup } from '~/types'

defineProps<{ group: VariantGroup }>()
const model = defineModel<string>({ required: true })
const name = useId()
</script>

<template>
  <fieldset class="variants">
    <legend>{{ group.label }}</legend>
    <div class="variants__list">
      <label v-for="option in group.options" :key="option.id" class="variant" :class="{ 'variant--text': !option.icon }">
        <input v-model="model" type="radio" class="sr-only" :name="name" :value="option.id">
        <span v-if="isIconName(option.icon)" class="variant__box"><BaseIcon :name="option.icon" :size="34" /></span>
        <span class="variant__label">{{ option.label }}</span>
      </label>
    </div>
  </fieldset>
</template>

<style scoped>
.variants legend { margin-bottom: 16px; font-size: 24px; font-weight: 600; line-height: 36px; }
.variants__list { display: grid; grid-template-columns: repeat(auto-fill, minmax(104px, 1fr)); gap: 20px 2px; }
.variant { display: flex; flex-direction: column; align-items: center; gap: 4px; font-size: 12px; font-weight: 500; line-height: 18px; text-align: center; cursor: pointer; }
.variant__box { display: grid; place-items: center; width: 80px; height: 66px; border: 1px solid #cecece; border-radius: 8px; color: #b9b9b9; transition: border-color 0.2s, color 0.2s; }
.variant:hover .variant__box { border-color: var(--faint); }
.variant:has(input:checked) { color: #b12118; }
.variant:has(input:checked) .variant__box { border-color: #b12118; color: #b12118; }
.variant:has(input:focus-visible) { outline: 2px solid var(--red); outline-offset: 3px; border-radius: 12px; }
.variant--text .variant__label { padding: 10px 16px; border: 1px solid var(--line); border-radius: 12px; font-size: 14px; white-space: nowrap; }
.variant--text:has(input:checked) .variant__label { border-color: var(--red); }
</style>
