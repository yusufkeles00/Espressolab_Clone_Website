<script setup lang="ts">
/** Ödeme adımlarının sağındaki sipariş özeti. Seçilen kargoya göre toplam güncellenir. */
const cart = useCartStore()
const checkout = useCheckoutStore()
</script>

<template>
  <aside class="summary" aria-label="Sipariş özeti">
    <h2>Sipariş Özeti <small>({{ cart.count }} ürün)</small></h2>
    <ul>
      <li v-for="item in cart.items" :key="item.key">
        <BaseImage :src="item.image" alt="" />
        <span><b>{{ item.name }}</b><small v-if="item.variantLabel">{{ item.variantLabel }}</small><small>{{ item.quantity }} adet</small></span>
        <span>{{ formatPrice(item.unitPrice * item.quantity) }}</span>
      </li>
    </ul>
    <dl>
      <div><dt>Ara Toplam</dt><dd>{{ formatPrice(checkout.totals.subtotal) }}</dd></div>
      <div v-if="checkout.totals.discount" class="summary__discount"><dt>İndirim ({{ cart.coupon?.code }})</dt><dd>-{{ formatPrice(checkout.totals.discount) }}</dd></div>
      <div><dt>{{ checkout.shipping.label }}</dt><dd>{{ checkout.totals.shipping ? formatPrice(checkout.totals.shipping) : 'Ücretsiz' }}</dd></div>
      <div class="summary__total"><dt>Toplam</dt><dd>{{ formatPrice(checkout.totals.total) }}</dd></div>
    </dl>
    <slot />
    <NuxtLink to="/alisveris/sepetim" class="summary__back">Sepete dön</NuxtLink>
  </aside>
</template>

<style scoped>
.summary { display: flex; flex-direction: column; gap: 16px; padding: 20px; border-radius: 14px; background: #fff; box-shadow: 0 1px 6px rgb(0 0 0 / 12%); }
.summary h2 { font-size: 18px; font-weight: 600; }
.summary h2 small { color: var(--muted); font-size: 14px; font-weight: 400; }
.summary ul { display: flex; flex-direction: column; gap: 12px; max-height: 280px; overflow-y: auto; }
.summary li { display: grid; grid-template-columns: 52px 1fr auto; align-items: center; gap: 10px; font-size: 13px; }
.summary li :deep(.image) { border: 1px solid var(--line-soft); border-radius: 10px; }
.summary li > span:nth-child(2) { display: flex; flex-direction: column; }
.summary li b { font-weight: 500; }
.summary li small { color: var(--muted); }
.summary dl { display: flex; flex-direction: column; gap: 10px; padding-top: 14px; border-top: 1px solid var(--line); font-size: 14px; }
.summary dl > div { display: flex; justify-content: space-between; gap: 12px; }
.summary__discount { color: #01622f; }
.summary__total { padding-top: 10px; border-top: 1px solid var(--line); font-size: 16px; font-weight: 600; }
.summary__back { align-self: center; color: var(--muted); font-size: 14px; text-decoration: underline; }
</style>
