<script setup lang="ts">
import { icons, type IconName } from '~/utils/icons'

withDefaults(defineProps<{ name: IconName; size?: number; filled?: boolean }>(), { size: 22 })
</script>

<template>
  <!-- İçerik utils/icons.ts içindeki sabit tablodan gelir, kullanıcı girdisi değildir. -->
  <!-- eslint-disable vue/no-v-html -->
  <svg
    :width="size" :height="size" viewBox="0 0 24 24" class="icon"
    :fill="filled ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="1.7"
    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" v-html="icons[name]"
  />
</template>

<style scoped>
.icon { flex: none; }
</style>
