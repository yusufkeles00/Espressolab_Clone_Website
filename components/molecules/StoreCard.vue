<script setup lang="ts">
import type { Store } from '~/types'

const props = defineProps<{ store: Store }>()
const now = useNow()
const status = computed(() => (now.value ? storeStatus(props.store.hours, now.value) : null))
</script>

<template>
  <NuxtLink :to="`/kurumsal/magazalar/${store.slug}`" class="store-card">
    <span class="store-card__info">
      <strong>{{ store.name }}</strong>
      <span class="store-card__address">{{ store.address }}</span>
      <span v-if="status" class="store-card__hours">
        <span class="store-card__state" :class="{ 'is-closed': !status.isOpen }">{{ status.isOpen ? 'Açık' : 'Kapalı' }}</span>
        Bugün, {{ status.hours.opens }} - {{ status.hours.closes }}
      </span>
    </span>
    <BaseIcon name="chevron-right" :size="20" />
  </NuxtLink>
</template>

<style scoped>
.store-card { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 118px; padding: 16px; border: 1px solid var(--line); border-radius: 14px; background: #fff; transition: box-shadow 0.2s; }
.store-card:hover { box-shadow: 0 4px 10px rgb(0 0 0 / 10%); }
.store-card__info { display: flex; flex-direction: column; gap: 6px; font-size: 14px; line-height: 20px; }
.store-card strong { font-weight: 600; }
.store-card__address { color: #4a5565; }
.store-card__hours { display: flex; align-items: center; gap: 8px; min-height: 24px; }
.store-card__state { padding: 2px 10px; border-radius: 20px; background: #dcfce7; color: #01622f; font-size: 12px; font-weight: 600; }
.store-card__state.is-closed { background: var(--red-soft); color: var(--red); }
</style>
