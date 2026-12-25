<script setup lang="ts">
import type { Order } from '~/types'

defineProps<{ order: Order }>()
</script>

<template>
  <article class="order">
    <header class="order__head">
      <div><span>Sipariş No</span><strong>{{ order.number }}</strong></div>
      <div><span>Tarih</span><strong>{{ formatDate(order.createdAt) }}</strong></div>
      <div><span>Toplam</span><strong>{{ formatPrice(order.totals.total) }}</strong></div>
      <BaseTag :active="order.status !== 'delivered'">{{ orderStatusLabels[order.status] }}</BaseTag>
    </header>
    <div class="order__body">
      <ul class="order__images" :aria-label="`${order.items.length} çeşit ürün`">
        <li v-for="item in order.items.slice(0, 4)" :key="item.productId + (item.variantLabel ?? '')"><BaseImage :src="item.image" :alt="item.name" /></li>
        <li v-if="order.items.length > 4" class="order__more">+{{ order.items.length - 4 }}</li>
      </ul>
      <BaseButton variant="outline" size="sm" :to="`/hesabim/siparislerim/${order.id}`">Sipariş Detayı</BaseButton>
    </div>
  </article>
</template>

<style scoped>
.order { border: 1px solid var(--line); border-radius: 14px; background: #fff; overflow: hidden; }
.order__head { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 28px; padding: 14px 16px; background: var(--surface-2); font-size: 13px; }
.order__head div { display: flex; flex-direction: column; }
.order__head span { color: var(--muted); }
.order__head :deep(.tag) { margin-left: auto; }
.order__body { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding: 16px; }
.order__images { display: flex; gap: 8px; }
.order__images li { width: 64px; border: 1px solid var(--line-soft); border-radius: 10px; overflow: hidden; }
.order__more { display: grid; place-items: center; color: var(--muted); font-size: 14px; font-weight: 600; }
</style>
