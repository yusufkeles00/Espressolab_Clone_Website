<script setup lang="ts">
import type { Product, ProductListResponse } from '~/types'

definePageMeta({ layout: 'shop' })
const cart = useCartStore()
const api = useApi()
const { data: suggestions } = await useAsyncData('cart-suggestions', async () => (await api.get<ProductListResponse<Product>>('/products', { badge: 'bestseller', sort: 'bestselling', limit: 10 })).data)
const isConfirming = ref(false)
const clearCart = (): void => {
  cart.clear()
  isConfirming.value = false
}
usePageSeo(() => ({ title: 'Sepetim', description: 'Sepetindeki ürünler' }))
</script>

<template>
  <div class="container shop-page">
    <BreadcrumbNav :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Alışveriş', to: '/alisveris' }, { label: 'Sepetim' }]" />
    <div v-if="!cart.isReady" class="cart__loading"><BaseSkeleton v-for="n in 3" :key="n" height="112px" radius="14px" /></div>
    <template v-else-if="cart.isEmpty">
      <BaseHeading :level="1" tone="ink">Sepetim</BaseHeading>
      <StatusMessage icon="basket" title="Sepetinde henüz ürün yok" action-label="Alışverişe Başla" to="/alisveris" />
    </template>
    <div v-else class="cart">
      <div>
        <div class="cart__top"><BaseHeading :level="1" tone="ink">Sepetim</BaseHeading><button type="button" @click="isConfirming = true">Sepeti Temizle</button></div>
        <ul><li v-for="item in cart.items" :key="item.key"><CartItemRow :item="item" @quantity="cart.setQuantity(item.key, $event)" @remove="cart.remove(item.key)" /></li></ul>
      </div>
      <CartSummary class="cart__summary">
        <BaseButton to="/odeme/adres" size="lg" block>Alışverişi Tamamla</BaseButton>
        <BaseButton variant="outline" to="/alisveris" size="lg" block>Alışverişe Devam Et</BaseButton>
      </CartSummary>
    </div>
    <section v-if="suggestions?.length" class="cart__more"><SectionHeading title="Çok Satanlar" tone="ink" to="/alisveris/urunler/cok-satanlar" /><ProductCarousel :products="suggestions" label="Çok satanlar" mini /></section>
    <ConfirmDialog :open="isConfirming" question="Sepetinizdeki tüm ürünleri silmek istediğinize emin misiniz?" @cancel="isConfirming = false" @confirm="clearCart" />
  </div>
</template>

<style scoped>
.cart { display: grid; gap: 28px; align-items: start; }
.cart__top { display: flex; align-items: center; justify-content: space-between; min-height: 57px; border-bottom: 1px solid var(--line); }
.cart__top button { color: var(--red); font-size: 14px; font-weight: 500; }
.cart__top button:hover { text-decoration: underline; }
.cart__loading { display: flex; flex-direction: column; gap: 14px; }
.cart__more { margin-top: 32px; }
@media (min-width: 1024px) { .cart { grid-template-columns: minmax(0, 1fr) 400px; gap: 32px; } .cart__summary { position: sticky; top: 60px; } }
</style>
