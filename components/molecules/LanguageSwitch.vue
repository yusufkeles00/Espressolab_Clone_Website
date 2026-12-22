<script setup lang="ts">
/** Arayüz Türkçedir. İngilizce seçilince durum bildirilir; çeviri bu sürümde yoktur. */
const emit = defineEmits<{ unavailable: [] }>()
const options = [{ value: 'tr', label: 'TR' }, { value: 'en', label: 'EN' }]
const locale = computed({ get: () => 'tr', set: (value: string) => { if (value !== 'tr') emit('unavailable') } })
</script>

<template>
  <div class="language">
    <DropdownMenu v-model="locale" label="TR" :options="options" chevron>
      <template #icon>
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#e30a17" /><circle cx="10.2" cy="12" r="4.6" fill="#fff" /><circle cx="11.4" cy="12" r="3.7" fill="#e30a17" /><path d="m17.2 12-3.3 1.08 2.04-2.82v3.48l-2.04-2.82z" fill="#fff" /></svg>
      </template>
    </DropdownMenu>
  </div>
</template>

<style scoped>
.language :deep(.dropdown__trigger) { min-height: 32px; gap: 6px; padding: 4px 12px 4px 5px; border-radius: 16px; color: var(--ink); }
.language :deep(.dropdown__menu) { min-width: 100px; }
</style>
