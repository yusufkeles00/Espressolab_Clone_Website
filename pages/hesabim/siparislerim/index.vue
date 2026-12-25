<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
const auth = useAuthStore()
const { data: orders, status, error, refresh } = useAsyncData('orders', () => useBackend().listOrders(auth.user?.uid ?? ''), { server: false, default: () => [] })
usePageSeo(() => ({ title: 'Siparişlerim', description: 'Geçmiş siparişlerin' }))
</script>

<template>
  <div>
    <div class="panel-head"><h1>Siparişlerim</h1></div>
    <div v-if="status === 'pending'" class="orders"><BaseSkeleton v-for="n in 2" :key="n" height="150px" radius="14px" /></div>
    <StatusMessage v-else-if="error" icon="alert" title="Siparişlerin yüklenemedi" :text="errorMessage(error)" action-label="Yeniden dene" @action="refresh()" />
    <StatusMessage v-else-if="!orders.length" icon="box" title="Henüz siparişin yok" text="Verdiğin siparişler burada listelenir." action-label="Alışverişe Başla" to="/alisveris" />
    <ul v-else class="orders"><li v-for="order in orders" :key="order.id"><OrderCard :order="order" /></li></ul>
  </div>
</template>

<style scoped>
.orders { display: flex; flex-direction: column; gap: 16px; }
</style>
