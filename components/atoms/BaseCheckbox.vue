<script setup lang="ts">
defineProps<{ name?: string }>()
const model = defineModel<boolean>({ required: true })
</script>

<template>
  <label class="checkbox">
    <input v-model="model" type="checkbox" :name="name">
    <span><slot /></span>
  </label>
</template>

<style scoped>
.checkbox { display: flex; align-items: flex-start; gap: 10px; font-size: 14px; cursor: pointer; }
.checkbox input { flex: none; width: 18px; height: 18px; margin: 1px 0 0; accent-color: var(--red); }
</style>
