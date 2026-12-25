<script setup lang="ts">
definePageMeta({ layout: 'checkout', middleware: ['auth', 'cart-not-empty'] })
const checkout = useCheckoutStore()
// Sayfa yenilenirse seçimler kaybolur; adres adımına dönülür.
if (!checkout.address) await navigateTo('/odeme/adres', { replace: true })

const next = (): void => {
  checkout.hasShipping = true
  void navigateTo('/odeme/odeme')
}
usePageSeo(() => ({ title: 'Kargo Seçimi', description: 'Ödeme: kargo adımı' }))
</script>

<template>
  <div class="container checkout-page">
    <div>
      <CheckoutSteps :current="2" />
      <section class="panel">
        <h1 class="checkout-page__title">Kargo Seçimi</h1>
        <fieldset class="shipping">
          <legend class="sr-only">Kargo seçeneği</legend>
          <label v-for="method in checkout.methods" :key="method.id" class="shipping__option" :class="{ 'is-selected': checkout.shippingId === method.id }">
            <input v-model="checkout.shippingId" type="radio" name="shipping" :value="method.id" class="sr-only">
            <span class="shipping__radio" aria-hidden="true" />
            <span class="shipping__text"><strong>{{ method.label }}</strong><small>{{ method.description }}</small></span>
            <b>{{ method.price ? formatPrice(method.price) : 'Ücretsiz' }}</b>
          </label>
        </fieldset>
      </section>
      <section v-if="checkout.address" class="panel checkout-page__address">
        <div class="checkout-page__head"><h2>Teslimat Adresi</h2><NuxtLink to="/odeme/adres">Değiştir</NuxtLink></div>
        <AddressCard :address="checkout.address" />
      </section>
    </div>
    <CheckoutSummary class="checkout-page__summary">
      <BaseButton size="lg" block @click="next">Ödemeye Geç</BaseButton>
    </CheckoutSummary>
  </div>
</template>

<style scoped>
.shipping { display: flex; flex-direction: column; gap: 12px; }
.shipping__option { display: flex; align-items: center; gap: 14px; padding: 16px; border: 1px solid var(--line); border-radius: 14px; cursor: pointer; transition: border-color 0.2s; }
.shipping__option:hover { border-color: var(--faint); }
.shipping__option.is-selected { border-color: var(--red); box-shadow: inset 0 0 0 1px var(--red); }
.shipping__option:has(input:focus-visible) { outline: 2px solid var(--red); outline-offset: 2px; }
.shipping__radio { flex: none; width: 18px; height: 18px; border: 2px solid #c7ccd3; border-radius: 50%; }
.is-selected .shipping__radio { border: 5px solid var(--red); }
.shipping__text { display: flex; flex: 1; flex-direction: column; gap: 2px; font-size: 14px; }
.shipping__text small { color: var(--muted); font-size: 13px; }
</style>
