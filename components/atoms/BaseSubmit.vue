<script setup lang="ts">
/** Form gönderme düğmesi. Eksik alan varken gri görünür ama tıklanabilir; böylece hatalar gösterilebilir. */
defineProps<{ ready: boolean }>()
</script>

<template>
  <button type="submit" class="submit" :class="{ 'is-ready': ready }"><slot /></button>
</template>

<style scoped>
.submit { align-self: center; width: 256px; max-width: 100%; min-height: 48px; border-radius: var(--radius-full); background: #d1d5dc; color: #364153; font-weight: 600; transition: background 0.2s; }
.submit:hover { background: #c2c7d0; }
.submit.is-ready { background: var(--red); color: #fff; }
.submit.is-ready:hover { background: var(--red-dark); }
</style>
