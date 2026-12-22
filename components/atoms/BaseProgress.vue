<script setup lang="ts">
const props = defineProps<{ value: number; max: number; label: string }>()
const percent = computed(() => Math.min(100, Math.round((props.value / props.max) * 100)))
</script>

<template>
  <span class="progress" role="progressbar" :aria-label="label" :aria-valuenow="percent" aria-valuemin="0" aria-valuemax="100">
    <span class="progress__bar" :style="{ width: `${percent}%` }" />
  </span>
</template>

<style scoped>
.progress { display: block; height: 6px; border-radius: 3px; background: var(--line); overflow: hidden; }
.progress__bar { display: block; height: 100%; background: var(--red); transition: width 0.4s var(--ease); }
</style>
