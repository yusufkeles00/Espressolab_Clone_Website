<script setup lang="ts">
import type { Address, AddressInput } from '~/types'

/** selectable verilirse kart bir radyo düğmesi gibi seçilir (ödeme adımı). */
defineProps<{ address: Address | AddressInput; selectable?: boolean; selected?: boolean; name?: string }>()
defineEmits<{ select: [] }>()
</script>

<template>
  <component :is="selectable ? 'label' : 'div'" class="address" :class="{ 'is-selected': selected, 'address--selectable': selectable }">
    <input v-if="selectable" type="radio" class="sr-only" :name="name" :checked="selected" @change="$emit('select')">
    <span class="address__head">
      <span v-if="selectable" class="address__radio" aria-hidden="true" />
      <strong>{{ address.title }}</strong>
    </span>
    <span class="address__body">
      <span>{{ address.fullName }} · {{ address.phone }}</span>
      <span>{{ address.line }}</span>
      <span>{{ [`${address.district} / ${address.city}`, address.postalCode].filter(Boolean).join(' ') }}</span>
    </span>
    <span v-if="$slots.default" class="address__actions"><slot /></span>
  </component>
</template>

<style scoped>
.address { display: flex; flex-direction: column; gap: 10px; height: 100%; padding: 16px; border: 1px solid var(--line); border-radius: 14px; background: #fff; font-size: 14px; }
.address--selectable { cursor: pointer; transition: border-color 0.2s; }
.address--selectable:hover { border-color: var(--faint); }
.address.is-selected { border-color: var(--red); box-shadow: inset 0 0 0 1px var(--red); }
.address:has(input:focus-visible) { outline: 2px solid var(--red); outline-offset: 2px; }
.address__head { display: flex; align-items: center; gap: 10px; font-size: 15px; }
.address__radio { width: 18px; height: 18px; border: 2px solid #c7ccd3; border-radius: 50%; }
.is-selected .address__radio { border: 5px solid var(--red); }
.address__body { display: flex; flex-direction: column; gap: 2px; color: #4a5565; line-height: 1.5; }
.address__actions { display: flex; gap: 8px; margin-top: auto; padding-top: 8px; }
</style>
