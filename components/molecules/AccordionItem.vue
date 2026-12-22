<script setup lang="ts">
defineProps<{ question: string }>()
</script>

<template>
  <details class="accordion">
    <summary>{{ question }}<BaseIcon name="plus" :size="22" class="accordion__plus" /><BaseIcon name="minus" :size="22" class="accordion__minus" /></summary>
    <div class="accordion__body"><slot /></div>
  </details>
</template>

<style scoped>
.accordion { border-bottom: 1px solid var(--line); }
.accordion summary { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 72px; padding: 12px 4px; font-size: 18px; font-weight: 500; cursor: pointer; list-style: none; }
.accordion summary::-webkit-details-marker { display: none; }
.accordion summary:hover { color: var(--red); }
.accordion[open] .accordion__plus, .accordion:not([open]) .accordion__minus { display: none; }
.accordion__body { padding: 0 4px 20px; color: var(--slate); font-size: 15px; }
</style>
