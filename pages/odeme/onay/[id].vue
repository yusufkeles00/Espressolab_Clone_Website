<script setup lang="ts">
definePageMeta({ layout: 'checkout', middleware: 'auth' })
const id = useRouteParam('id')
const auth = useAuthStore()
const { data: order, status, error, refresh } = useAsyncData(() => `confirm:${id.value}`, () => useBackend().getOrder(auth.user?.uid ?? '', id.value), { server: false })
usePageSeo(() => ({ title: 'Siparişin Alındı', description: 'Sipariş onayı' }))
</script>

<template>
  <div class="container confirm">
    <div v-if="status === 'pending'"><BaseSkeleton height="360px" radius="14px" /></div>
    <StatusMessage v-else-if="error" icon="alert" title="Sipariş bilgisi yüklenemedi" :text="errorMessage(error)" action-label="Yeniden dene" @action="refresh()" />
    <StatusMessage v-else-if="!order" icon="box" title="Sipariş bulunamadı" action-label="Siparişlerime Git" to="/hesabim/siparislerim" />
    <section v-else class="panel confirm__card">
      <span class="confirm__icon"><BaseIcon name="check" :size="40" /></span>
      <h1>Siparişin alındı</h1>
      <p>Teşekkürler {{ auth.firstName }}. Sipariş numaran <b>{{ order.number }}</b>. Sipariş hazırlandıkça Siparişlerim sayfasından takip edebilirsin.</p>
      <p class="confirm__note">Bu bir ders projesidir: ödeme alınmadı ve ürün gönderilmeyecek.</p>
      <dl class="confirm__facts">
        <div><dt>Teslimat</dt><dd>{{ order.shipping.label }}, {{ order.address.district }} / {{ order.address.city }}</dd></div>
        <div><dt>Ödeme</dt><dd>Kart •••• {{ order.payment.last4 }}</dd></div>
        <div><dt>Ürün</dt><dd>{{ order.items.reduce((sum, item) => sum + item.quantity, 0) }} adet</dd></div>
        <div><dt>Toplam</dt><dd>{{ formatPrice(order.totals.total) }}</dd></div>
      </dl>
      <div class="confirm__actions">
        <BaseButton :to="`/hesabim/siparislerim/${order.id}`">Sipariş Detayı</BaseButton>
        <BaseButton variant="outline" to="/alisveris">Alışverişe Devam Et</BaseButton>
      </div>
    </section>
  </div>
</template>

<style scoped>
.confirm { max-width: calc(640px + var(--gutter) * 2); }
.confirm__card { display: flex; flex-direction: column; align-items: center; gap: 14px; padding: 40px 24px; text-align: center; }
.confirm__icon { display: grid; place-items: center; width: 80px; height: 80px; border-radius: 50%; background: #dcfce7; color: #01622f; }
.confirm h1 { font-family: var(--font-display); font-size: 38px; font-weight: 400; text-transform: uppercase; }
.confirm__note { color: var(--muted); font-size: 13px; }
.confirm__facts { display: flex; flex-direction: column; gap: 8px; width: 100%; margin-block: 8px; padding: 16px; border-radius: 10px; background: var(--surface-2); font-size: 14px; text-align: left; }
.confirm__facts > div { display: flex; justify-content: space-between; gap: 12px; }
.confirm__facts dt { color: var(--muted); }
.confirm__actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; }
</style>
