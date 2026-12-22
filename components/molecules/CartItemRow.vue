<script setup lang="ts">
import type { CartItem } from '~/types'

const props = defineProps<{ item: CartItem }>()
const emit = defineEmits<{ quantity: [value: number]; remove: [] }>()
const quantity = computed({ get: () => props.item.quantity, set: (value: number) => emit('quantity', value) })
const link = computed(() => productPath(props.item.slug))
</script>

<template>
  <div class="cart-item">
    <NuxtLink :to="link" class="cart-item__image" tabindex="-1" aria-hidden="true"><BaseImage :src="item.image" alt="" /></NuxtLink>
    <div class="cart-item__info">
      <p class="cart-item__price"><BasePrice :value="item.unitPrice * item.quantity" size="sm" /><BasePrice v-if="item.oldPrice" :value="item.oldPrice * item.quantity" struck /></p>
      <NuxtLink :to="link" class="cart-item__name">{{ item.name }}</NuxtLink>
      <p v-if="item.variantLabel" class="cart-item__variant">{{ item.variantLabel }}</p>
      <div class="cart-item__controls">
        <QuantitySelector v-model="quantity" :max="item.stock" size="sm" removable :label="`${item.name} adedi`" @remove="emit('remove')" />
        <p>Birim Fiyat : {{ formatPrice(item.unitPrice) }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cart-item { display: grid; grid-template-columns: 96px 1fr; gap: 16px; align-items: center; padding-block: 16px; border-bottom: 1px solid var(--line); }
.cart-item__image { border: 1px solid var(--line-soft); border-radius: 14px; overflow: hidden; }
.cart-item__price { display: flex; align-items: baseline; gap: 8px; }
.cart-item__price :deep(.price--sm) { font-size: 14px; font-weight: 700; }
.cart-item__name { font-size: 14px; font-weight: 500; line-height: 20px; }
.cart-item__name:hover { color: var(--red); }
.cart-item__variant { color: var(--muted); font-size: 12px; }
.cart-item__controls { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px; margin-top: 8px; color: #4a5565; font-size: 12px; }
</style>
