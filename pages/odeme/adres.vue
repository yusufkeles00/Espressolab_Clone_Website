<script setup lang="ts">
definePageMeta({ layout: 'checkout', middleware: ['auth', 'cart-not-empty'] })
const checkout = useCheckoutStore()
const { addresses, status, error, refresh, editing, isModalOpen, isSaving, openNew, openEdit, save } = useAddresses()
const selectedId = ref(checkout.address?.id ?? '')
// İlk yüklemede seçili adres yoksa ilk kayıtlı adres seçilir.
watch(addresses, (list) => {
  if (!list.some((address) => address.id === selectedId.value)) selectedId.value = list[0]?.id ?? ''
}, { immediate: true })

const saveAndSelect = async (input: Parameters<typeof save>[0]): Promise<void> => {
  const saved = await save(input)
  if (saved) selectedId.value = saved.id
}
const next = (): void => {
  const address = addresses.value.find((entry) => entry.id === selectedId.value)
  if (!address) return
  checkout.address = address
  void navigateTo('/odeme/kargo')
}
usePageSeo(() => ({ title: 'Teslimat Adresi', description: 'Ödeme: adres adımı' }))
</script>

<template>
  <div class="container checkout-page">
    <div>
      <CheckoutSteps :current="1" />
      <section class="panel">
        <div class="checkout-page__head"><h1>Teslimat Adresi</h1><BaseButton variant="outline" size="sm" @click="openNew"><BaseIcon name="plus" :size="16" />Yeni Adres</BaseButton></div>
        <div v-if="status === 'pending'" class="checkout-page__grid"><BaseSkeleton v-for="n in 2" :key="n" height="150px" radius="14px" /></div>
        <StatusMessage v-else-if="error" icon="alert" title="Adreslerin yüklenemedi" :text="errorMessage(error)" action-label="Yeniden dene" @action="refresh()" />
        <StatusMessage v-else-if="!addresses.length" icon="pin" title="Kayıtlı adresin yok" text="Devam etmek için bir teslimat adresi ekle." action-label="Adres Ekle" @action="openNew" />
        <ul v-else class="checkout-page__grid" role="radiogroup" aria-label="Teslimat adresi">
          <li v-for="address in addresses" :key="address.id">
            <AddressCard :address="address" selectable name="address" :selected="address.id === selectedId" @select="selectedId = address.id">
              <BaseButton variant="plain" size="sm" @click.prevent="openEdit(address)"><BaseIcon name="edit" :size="16" />Düzenle</BaseButton>
            </AddressCard>
          </li>
        </ul>
      </section>
    </div>
    <CheckoutSummary class="checkout-page__summary">
      <BaseButton size="lg" block :disabled="!selectedId" @click="next">Kargo Seçimine Geç</BaseButton>
    </CheckoutSummary>
    <AddressModal :open="isModalOpen" :address="editing" :busy="isSaving" @close="isModalOpen = false" @submit="saveAndSelect" />
  </div>
</template>
