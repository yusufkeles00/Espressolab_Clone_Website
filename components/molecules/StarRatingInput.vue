<script setup lang="ts">
/** 1-5 yıldız seçimi. Klavyede ok tuşlarıyla da değişir (radyo grubu). */
const model = defineModel<number>({ required: true })
defineProps<{ error?: string | null }>()
const name = useId()
const labels = ['Çok kötü', 'Kötü', 'Fena değil', 'İyi', 'Çok iyi']
const hovered = ref(0)
</script>

<template>
  <fieldset class="stars">
    <legend>Puanın</legend>
    <div class="stars__row" @mouseleave="hovered = 0">
      <label v-for="(label, index) in labels" :key="label" :class="{ 'is-on': (hovered || model) > index }" @mouseenter="hovered = index + 1">
        <input v-model="model" type="radio" class="sr-only" :name="name" :value="index + 1">
        <span aria-hidden="true">★</span><span class="sr-only">{{ index + 1 }} yıldız, {{ label }}</span>
      </label>
      <span class="stars__text">{{ model ? labels[model - 1] : 'Seçilmedi' }}</span>
    </div>
    <p v-if="error" class="stars__error" role="alert">{{ error }}</p>
  </fieldset>
</template>

<style scoped>
.stars legend { margin-bottom: 4px; font-size: 13px; font-weight: 600; }
.stars__row { display: flex; align-items: center; gap: 2px; }
.stars label { color: var(--line); font-size: 30px; line-height: 1; cursor: pointer; transition: color 0.15s; }
.stars label.is-on { color: var(--orange); }
.stars label:has(input:focus-visible) { outline: 2px solid var(--red); outline-offset: 2px; border-radius: 4px; }
.stars__text { margin-left: 10px; color: var(--muted); font-size: 14px; }
.stars__error { margin-top: 4px; color: var(--red); font-size: 13px; }
</style>
