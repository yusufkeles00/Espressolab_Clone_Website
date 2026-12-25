<script setup lang="ts">
/** Ödeme adımları. Geçilen adımlara geri dönülebilir. */
defineProps<{ current: 1 | 2 | 3 }>()
const steps = [
  { label: 'Adres', to: '/odeme/adres' },
  { label: 'Kargo', to: '/odeme/kargo' },
  { label: 'Ödeme', to: '/odeme/odeme' },
] as const
</script>

<template>
  <nav aria-label="Ödeme adımları">
    <ol class="steps">
      <li v-for="(step, index) in steps" :key="step.to" :class="{ 'is-done': index + 1 < current, 'is-current': index + 1 === current }">
        <NuxtLink v-if="index + 1 < current" :to="step.to"><span class="steps__dot"><BaseIcon name="check" :size="16" /></span>{{ step.label }}</NuxtLink>
        <span v-else :aria-current="index + 1 === current ? 'step' : undefined"><span class="steps__dot">{{ index + 1 }}</span>{{ step.label }}</span>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.steps { display: flex; gap: 8px; margin-bottom: 24px; }
.steps li { display: flex; flex: 1; align-items: center; gap: 8px; color: var(--muted); font-size: 14px; font-weight: 600; }
.steps li:not(:last-child)::after { content: ''; flex: 1; height: 2px; border-radius: 2px; background: var(--line); }
.steps li.is-done::after { background: var(--red); }
.steps a, .steps li > span { display: flex; align-items: center; gap: 8px; white-space: nowrap; }
.steps__dot { display: grid; place-items: center; width: 30px; height: 30px; border: 2px solid var(--line); border-radius: 50%; background: #fff; font-size: 13px; }
.is-current { color: var(--ink) !important; }
.is-current .steps__dot { border-color: var(--red); color: var(--red); }
.is-done { color: var(--ink) !important; }
.is-done .steps__dot { border-color: var(--red); background: var(--red); color: #fff; }
.steps a:hover { color: var(--red); }
</style>
