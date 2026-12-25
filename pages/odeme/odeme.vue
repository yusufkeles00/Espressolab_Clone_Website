<script setup lang="ts">
import type { OrderInput } from '~/types'

definePageMeta({ layout: 'checkout', middleware: ['auth', 'cart-not-empty'] })
const auth = useAuthStore()
const cart = useCartStore()
const checkout = useCheckoutStore()
const toast = useToast()
if (!checkout.address) await navigateTo('/odeme/adres', { replace: true })
else if (!checkout.hasShipping) await navigateTo('/odeme/kargo', { replace: true })

// Kart bilgisi yalnızca bu formda yaşar; siparişe son dört hane dışında hiçbir şey yazılmaz.
const { values, errors, isValid, touch, validate } = useFormValidation(
  { holder: '', number: '', expiry: '', cvc: '', installments: '1' },
  { holder: [required('Kart üzerindeki isim')], number: [required('Kart numarası'), cardNumber], expiry: [required('Son kullanma tarihi'), cardExpiry(new Date())], cvc: [required('Güvenlik kodu'), cardCvc] },
)
watch(() => values.number, (value) => {
  const formatted = value.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ')
  if (formatted !== value) values.number = formatted
})
watch(() => values.expiry, (value, previous) => {
  const digitsOnly = value.replace(/\D/g, '').slice(0, 4)
  // Silerken eğik çizgi geri eklenmesin
  const formatted = digitsOnly.length > 2 || (digitsOnly.length === 2 && value.length > previous.length) ? `${digitsOnly.slice(0, 2)}/${digitsOnly.slice(2)}` : digitsOnly
  if (formatted !== value) values.expiry = formatted
})
const installmentOptions = computed(() => [1, 3, 6].map((count) => ({
  value: String(count),
  label: count === 1 ? `Tek çekim (${formatPrice(checkout.totals.total)})` : `${count} taksit (${count} × ${formatPrice(checkout.totals.total / count)})`,
})))

const accepted = ref(false)
const isConsentMissing = ref(false)
const isPaying = ref(false)

const pay = async (): Promise<void> => {
  const user = auth.user
  const address = checkout.address
  const valid = validate()
  isConsentMissing.value = !accepted.value
  if (!user || !address || !valid || !accepted.value) return
  isPaying.value = true
  try {
    const { id: _id, ...addressSnapshot } = address
    const input: OrderInput = {
      items: cart.items.map((item) => ({ productId: item.productId, slug: item.slug, name: item.name, image: item.image, variantLabel: item.variantLabel, unitPrice: item.unitPrice, quantity: item.quantity })),
      address: addressSnapshot,
      shipping: { id: checkout.shipping.id, label: checkout.shipping.label, price: checkout.shipping.price },
      payment: { holder: values.holder.trim().toLocaleUpperCase('tr'), last4: values.number.replace(/\D/g, '').slice(-4), installments: Number(values.installments) },
      totals: checkout.totals,
      couponCode: cart.coupon?.code ?? null,
    }
    const order = await useBackend().createOrder(user.uid, input)
    // Sepet boşalınca bu sayfanın middleware'i tetiklenmesin diye önce yönlendirilir.
    await navigateTo(`/odeme/onay/${order.id}`, { replace: true })
    cart.clear()
    checkout.reset()
  } catch (failure) {
    toast.error(errorMessage(failure))
  } finally {
    isPaying.value = false
  }
}
usePageSeo(() => ({ title: 'Ödeme', description: 'Ödeme: kart bilgileri' }))
</script>

<template>
  <form class="container checkout-page" novalidate @submit.prevent="pay">
    <div>
      <CheckoutSteps :current="3" />
      <section class="panel payment">
        <h1 class="checkout-page__title">Kart Bilgileri</h1>
        <FormAlert kind="info">Bu ödeme bir <b>simülasyondur</b>, karttan para çekilmez. Gerçek kart bilgisi girme; test için <b>4242 4242 4242 4242</b>, ileri bir tarih ve herhangi 3 haneli kod kullan.</FormAlert>
        <div class="payment__grid">
          <FormField v-model="values.holder" class="wide" name="holder" label="Kart üzerindeki isim" autocomplete="off" :error="errors.holder" @blur="touch('holder')" />
          <FormField v-model="values.number" class="wide" name="number" label="Kart numarası" inputmode="numeric" autocomplete="off" placeholder="0000 0000 0000 0000" :maxlength="19" :error="errors.number" @blur="touch('number')" />
          <FormField v-model="values.expiry" name="expiry" label="Son kullanma (AA/YY)" inputmode="numeric" autocomplete="off" placeholder="AA/YY" :maxlength="5" :error="errors.expiry" @blur="touch('expiry')" />
          <FormField v-model="values.cvc" name="cvc" label="Güvenlik kodu (CVC)" inputmode="numeric" autocomplete="off" placeholder="000" :maxlength="4" :error="errors.cvc" @blur="touch('cvc')" />
          <FormField v-model="values.installments" class="wide" as="select" name="installments" label="Taksit" :options="installmentOptions" />
        </div>
      </section>
    </div>
    <CheckoutSummary class="checkout-page__summary">
      <div class="payment__consent">
        <BaseCheckbox v-model="accepted" name="agreements">
          <NuxtLink to="/alisveris/on-bilgilendirme-formu" target="_blank">Ön Bilgilendirme Formu</NuxtLink>'nu ve <NuxtLink to="/alisveris/mesafeli-satis-sozlesmesi" target="_blank">Mesafeli Satış Sözleşmesi</NuxtLink>'ni okudum, onaylıyorum.
        </BaseCheckbox>
        <p v-if="isConsentMissing && !accepted" role="alert">Devam etmek için sözleşmeleri onayla.</p>
      </div>
      <BaseSubmit :ready="isValid && accepted" :busy="isPaying" block>{{ isPaying ? 'Ödeme işleniyor...' : `${formatPrice(checkout.totals.total)} Öde` }}</BaseSubmit>
    </CheckoutSummary>
  </form>
</template>

<style scoped>
.payment { display: flex; flex-direction: column; gap: 18px; }
.payment__grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.wide { grid-column: 1 / -1; }
.payment__consent { font-size: 13px; }
.payment__consent a { color: var(--red); text-decoration: underline; }
.payment__consent p { margin-top: 6px; color: var(--red); }
</style>
