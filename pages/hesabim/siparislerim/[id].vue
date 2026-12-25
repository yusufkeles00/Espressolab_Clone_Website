<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
const id = useRouteParam('id')
const auth = useAuthStore()
const { data: order, status, error, refresh } = useAsyncData(() => `order:${id.value}`, () => useBackend().getOrder(auth.user?.uid ?? '', id.value), { server: false })
usePageSeo(() => ({ title: order.value ? `Sipariş ${order.value.number}` : 'Sipariş Detayı', description: 'Sipariş detayı' }))
</script>

<template>
  <div>
    <BreadcrumbNav :items="[{ label: 'Hesabım', to: '/hesabim' }, { label: 'Siparişlerim', to: '/hesabim/siparislerim' }, { label: order?.number ?? 'Detay' }]" />
    <div v-if="status === 'pending'" class="detail__loading"><BaseSkeleton height="320px" radius="14px" /></div>
    <StatusMessage v-else-if="error" icon="alert" title="Sipariş yüklenemedi" :text="errorMessage(error)" action-label="Yeniden dene" @action="refresh()" />
    <StatusMessage v-else-if="!order" icon="box" title="Sipariş bulunamadı" text="Bu sipariş hesabına ait değil ya da silinmiş." action-label="Siparişlerime Dön" to="/hesabim/siparislerim" />
    <template v-else>
      <div class="panel-head"><h1>Sipariş {{ order.number }}</h1><BaseTag :active="order.status !== 'delivered'">{{ orderStatusLabels[order.status] }}</BaseTag></div>
      <div class="detail">
        <section class="panel">
          <h2>Ürünler</h2>
          <ul class="detail__items">
            <li v-for="item in order.items" :key="item.productId + (item.variantLabel ?? '')">
              <NuxtLink :to="productPath(item.slug)"><BaseImage :src="item.image" alt="" /></NuxtLink>
              <span><NuxtLink :to="productPath(item.slug)">{{ item.name }}</NuxtLink><small v-if="item.variantLabel">{{ item.variantLabel }}</small><small>{{ item.quantity }} × {{ formatPrice(item.unitPrice) }}</small></span>
              <b>{{ formatPrice(item.unitPrice * item.quantity) }}</b>
            </li>
          </ul>
        </section>
        <div class="detail__side">
          <section class="panel">
            <h2>Sipariş Bilgisi</h2>
            <dl class="detail__list">
              <div><dt>Tarih</dt><dd>{{ formatDate(order.createdAt) }}, {{ formatTime(order.createdAt) }}</dd></div>
              <div><dt>Kargo</dt><dd>{{ order.shipping.label }}</dd></div>
              <div><dt>Ödeme</dt><dd>Kart •••• {{ order.payment.last4 }}{{ order.payment.installments > 1 ? `, ${order.payment.installments} taksit` : '' }}</dd></div>
            </dl>
          </section>
          <section class="panel"><h2>Teslimat Adresi</h2><AddressCard :address="order.address" /></section>
          <section class="panel">
            <h2>Ödeme Özeti</h2>
            <dl class="detail__list">
              <div><dt>Ara Toplam</dt><dd>{{ formatPrice(order.totals.subtotal) }}</dd></div>
              <div v-if="order.totals.discount"><dt>İndirim<template v-if="order.couponCode"> ({{ order.couponCode }})</template></dt><dd>-{{ formatPrice(order.totals.discount) }}</dd></div>
              <div><dt>Kargo</dt><dd>{{ order.totals.shipping ? formatPrice(order.totals.shipping) : 'Ücretsiz' }}</dd></div>
              <div class="detail__total"><dt>Toplam</dt><dd>{{ formatPrice(order.totals.total) }}</dd></div>
            </dl>
          </section>
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.detail { display: grid; gap: 20px; align-items: start; margin-top: 4px; }
.detail__loading { margin-top: 20px; }
.detail__side { display: flex; flex-direction: column; gap: 20px; }
.detail__side :deep(.address) { padding: 0; border: 0; }
.detail__items li { display: grid; grid-template-columns: 72px 1fr auto; align-items: center; gap: 14px; padding-block: 12px; border-bottom: 1px solid var(--line-soft); font-size: 14px; }
.detail__items li:last-child { border: 0; }
.detail__items li :deep(.image) { border: 1px solid var(--line-soft); border-radius: 10px; }
.detail__items span { display: flex; flex-direction: column; gap: 2px; }
.detail__items span a:hover { color: var(--red); }
.detail__items small { color: var(--muted); }
.detail__list { display: flex; flex-direction: column; gap: 8px; font-size: 14px; }
.detail__list > div { display: flex; justify-content: space-between; gap: 12px; }
.detail__list dt { color: var(--muted); }
.detail__total { padding-top: 8px; border-top: 1px solid var(--line); font-weight: 600; }
.detail__total dt { color: var(--ink) !important; }
@media (min-width: 1100px) { .detail { grid-template-columns: minmax(0, 1fr) 320px; } }
</style>
