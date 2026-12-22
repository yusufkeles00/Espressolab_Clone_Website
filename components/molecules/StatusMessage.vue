<script setup lang="ts">
import type { IconName } from '~/utils/icons'

/** Boş ve hata durumlarının ortak görünümü */
defineProps<{ icon: IconName; title: string; text?: string; actionLabel?: string; to?: string }>()
defineEmits<{ action: [] }>()
</script>

<template>
  <div class="status">
    <span class="status__icon"><BaseIcon :name="icon" :size="44" /></span>
    <p class="status__title">{{ title }}</p>
    <p v-if="text" class="status__text">{{ text }}</p>
    <BaseButton v-if="actionLabel" variant="outline" :to="to" @click="$emit('action')">{{ actionLabel }}</BaseButton>
  </div>
</template>

<style scoped>
.status { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 56px 16px; text-align: center; }
.status__icon { display: grid; place-items: center; width: 92px; height: 92px; border-radius: 50%; background: var(--red-soft); color: var(--red); }
.status__title { font-size: 18px; font-weight: 600; }
.status__text { max-width: 46ch; color: var(--muted); font-size: 15px; }
</style>
