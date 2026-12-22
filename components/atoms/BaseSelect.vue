<script setup lang="ts">
defineProps<{
  id?: string
  name?: string
  options: { value: string; label: string }[]
  placeholder?: string
  disabled?: boolean
  invalid?: boolean
  label?: string
}>()
const model = defineModel<string>({ required: true })
</script>

<template>
  <select
    :id="id" v-model="model" class="select" :class="{ 'select--invalid': invalid }" :name="name"
    :disabled="disabled" :aria-label="label" :aria-invalid="invalid || undefined"
  >
    <option v-if="placeholder" value="">{{ placeholder }}</option>
    <option v-for="option in options" :key="option.value" :value="option.value">{{ option.label }}</option>
  </select>
</template>

<style scoped>
.select {
  width: 100%;
  min-height: 48px;
  padding: 10px 40px 10px 16px;
  border: 1px solid #e4e7e9;
  border-radius: 16px;
  background: #fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' stroke='%236b7280' stroke-width='1.8'%3E%3Cpath d='m4 6 4 4 4-4'/%3E%3C/svg%3E") no-repeat right 14px center;
  appearance: none;
  font-size: 14px;
}
.select:has(option[value='']:checked) { color: #757575; }
.select option { color: var(--ink); }
.select:focus { outline: none; border-color: var(--red); box-shadow: 0 0 0 3px var(--red-soft); }
.select:disabled { background-color: var(--surface-3); color: var(--faint); }
.select--invalid { border-color: var(--red); }
</style>
