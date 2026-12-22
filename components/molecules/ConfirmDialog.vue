<script setup lang="ts">
defineProps<{ open: boolean; question: string }>()
defineEmits<{ confirm: []; cancel: [] }>()
</script>

<template>
  <AppDialog :open="open" title="Onay" hide-title class="confirm" @close="$emit('cancel')">
    <div class="confirm__body">
      <BaseIcon name="alert" :size="56" />
      <p>{{ question }}</p>
      <div><BaseButton variant="outline" @click="$emit('cancel')">Hayır</BaseButton><BaseButton @click="$emit('confirm')">Evet</BaseButton></div>
    </div>
  </AppDialog>
</template>

<style scoped>
.confirm.dialog--center { width: min(440px, calc(100vw - 32px)); }
.confirm__body { display: flex; flex-direction: column; align-items: center; gap: 20px; padding-bottom: 12px; font-weight: 500; text-align: center; }
.confirm__body svg { color: var(--red); }
.confirm__body div { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; width: 100%; }
</style>
