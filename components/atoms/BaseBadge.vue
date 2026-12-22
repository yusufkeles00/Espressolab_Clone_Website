<script setup lang="ts">
import type { ProductBadge } from '~/types'

defineProps<{ kind: ProductBadge }>()
const labels: Record<ProductBadge, string> = { new: 'Yeni', bestseller: 'Çok Satan' }
</script>

<template>
  <span class="badge" :class="`badge--${kind}`">{{ labels[kind] }}</span>
</template>

<style scoped>
/* Kartın üst kenarından sarkan yarım hap */
.badge {
  display: inline-block;
  padding: 3px 18px 4px;
  border-radius: 0 0 30px 30px;
  color: #fff;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
}
.badge--new { background: #00a63e; }
.badge--bestseller { background: #f59702; }
</style>
