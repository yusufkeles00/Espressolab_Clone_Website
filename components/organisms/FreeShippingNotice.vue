<script setup lang="ts">
const cart = useCartStore()
</script>

<template>
  <div class="shipping">
    <p v-if="cart.totals.freeShippingRemaining > 0">Ücretsiz kargo için <b>{{ formatPrice(cart.totals.freeShippingRemaining) }}</b> daha ekle.</p>
    <p v-else>Kargon ücretsiz.</p>
    <BaseProgress :value="FREE_SHIPPING_LIMIT - cart.totals.freeShippingRemaining" :max="FREE_SHIPPING_LIMIT" label="Ücretsiz kargo ilerlemesi" />
  </div>
</template>

<style scoped>
.shipping { display: flex; flex-direction: column; gap: 8px; padding: 12px 14px; border-radius: 12px; background: var(--surface-2); font-size: 13px; }
</style>
