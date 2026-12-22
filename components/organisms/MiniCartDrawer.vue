<script setup lang="ts">
const ui = useUiStore()
const cart = useCartStore()
</script>

<template>
  <AppDialog :open="ui.overlay === 'mini-cart'" :title="`Sepetim (${cart.count})`" side="right" @close="ui.close()">
    <StatusMessage v-if="cart.isEmpty" icon="basket" title="Sepetinde henüz ürün yok" action-label="Alışverişe Başla" to="/alisveris" />
    <template v-else>
      <FreeShippingNotice />
      <ul><li v-for="item in cart.items" :key="item.key"><CartItemRow :item="item" @quantity="cart.setQuantity(item.key, $event)" @remove="cart.remove(item.key)" /></li></ul>
    </template>
    <template v-if="!cart.isEmpty" #footer>
      <div class="mini-cart__total"><span>Ara toplam</span><BasePrice :value="cart.totals.subtotal" /></div>
      <BaseButton to="/alisveris/sepetim" block size="lg">Sepete Git</BaseButton>
    </template>
  </AppDialog>
</template>

<style scoped>
.mini-cart__total { display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px; font-weight: 600; }
</style>
