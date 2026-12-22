<script setup lang="ts">
const { cart, submitCoupon } = useCart()
const code = ref('')
const error = ref('')
const errorId = useId()

const apply = (): void => {
  if (!code.value.trim()) return
  error.value = submitCoupon(code.value) ? '' : 'Bu kod geçerli değil. DEMO10 veya DEMO20 dene.'
  if (!error.value) code.value = ''
}
</script>

<template>
  <aside class="summary" aria-label="Sipariş özeti">
    <form v-if="!cart.coupon" class="summary__coupon" @submit.prevent="apply">
      <input v-model="code" type="text" name="coupon" autocomplete="off" placeholder="Kupon kodu ekle" aria-label="Kupon kodu" :aria-invalid="!!error" :aria-describedby="error ? errorId : undefined">
      <button type="submit" :class="{ 'is-ready': code.trim() }">Uygula</button>
      <p v-if="error" :id="errorId" role="alert">{{ error }}</p>
    </form>
    <dl>
      <div><dt>Ara Toplam</dt><dd>{{ formatPrice(cart.totals.subtotal) }}</dd></div>
      <div v-if="cart.coupon" class="summary__discount">
        <dt>İndirim ({{ cart.coupon.code }}) <button type="button" @click="cart.removeCoupon()">Kaldır</button></dt>
        <dd>-{{ formatPrice(cart.totals.discount) }}</dd>
      </div>
      <div><dt>Kargo</dt><dd>{{ cart.totals.shipping ? formatPrice(cart.totals.shipping) : 'Ücretsiz' }}</dd></div>
      <div class="summary__total"><dt>Toplam</dt><dd>{{ formatPrice(cart.totals.total) }}</dd></div>
    </dl>
    <slot />
  </aside>
</template>

<style scoped>
.summary { display: flex; flex-direction: column; gap: 16px; padding: 16px; border-radius: 14px; background: #fff; box-shadow: 0 1px 6px rgb(0 0 0 / 14%); }
.summary dl { display: flex; flex-direction: column; gap: 12px; padding-block: 4px; font-size: 14px; }
.summary dl > div { display: flex; justify-content: space-between; gap: 12px; }
.summary dd { font-variant-numeric: tabular-nums; }
.summary__discount { color: #01622f; }
.summary__discount button { margin-left: 6px; color: var(--muted); font-size: 12px; text-decoration: underline; }
.summary__total { padding-top: 12px; border-top: 1px solid var(--line); font-size: 16px; font-weight: 600; }
.summary__coupon { display: grid; grid-template-columns: 1fr 79px; gap: 8px; }
.summary__coupon input { min-width: 0; height: 48px; padding-inline: 14px; border: 1px solid #d1d5dc; border-radius: 8px; font-size: 14px; }
.summary__coupon button { border-radius: 40px; background: #e5e7eb; color: #4a5565; font-size: 14px; font-weight: 500; }
.summary__coupon .is-ready { background: var(--red); color: #fff; }
.summary__coupon p { grid-column: 1 / -1; color: var(--red); font-size: 13px; }
</style>
