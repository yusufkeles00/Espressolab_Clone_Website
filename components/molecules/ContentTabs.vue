<script setup lang="ts">
defineProps<{ tabs: { id: string; label: string }[]; pill?: boolean }>()
const model = defineModel<string>({ required: true })
</script>

<template>
  <div class="tabs" :class="{ 'tabs--pill': pill }" role="tablist">
    <button v-for="tab in tabs" :key="tab.id" type="button" role="tab" :aria-selected="tab.id === model" @click="model = tab.id">{{ tab.label }}</button>
  </div>
</template>

<style scoped>
.tabs { display: flex; gap: 24px; overflow-x: auto; border-bottom: 1px solid var(--line-soft); scrollbar-width: none; }
.tabs button { flex: none; padding: 0 0 9px; border-bottom: 2px solid transparent; color: #4a5565; font-size: 14px; }
.tabs button[aria-selected='true'] { border-color: var(--red); color: var(--red); }
.tabs--pill { gap: 4px; width: fit-content; max-width: 100%; padding: 5px; border: 1px solid var(--red); line-height: 20px; border-radius: var(--radius-full); }
.tabs--pill button { padding: 8px 14px; border: 0; border-radius: var(--radius-full); color: #8a8a8a; font-weight: 600; }
.tabs--pill button[aria-selected='true'] { background: var(--red); color: #fff; }
</style>
