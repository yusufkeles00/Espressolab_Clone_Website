<script setup lang="ts">
import type { Address } from '~/types'

definePageMeta({ layout: 'account', middleware: 'auth' })
const { addresses, status, error, refresh, editing, isModalOpen, isSaving, openNew, openEdit, save, remove } = useAddresses()
const deleting = ref<Address | null>(null)
const confirmDelete = async (): Promise<void> => {
  if (deleting.value) await remove(deleting.value)
  deleting.value = null
}
usePageSeo(() => ({ title: 'Adreslerim', description: 'Kayıtlı teslimat adreslerin' }))
</script>

<template>
  <div>
    <div class="panel-head"><h1>Adreslerim</h1><BaseButton @click="openNew"><BaseIcon name="plus" :size="18" />Yeni Adres Ekle</BaseButton></div>
    <div v-if="status === 'pending'" class="addresses"><BaseSkeleton v-for="n in 2" :key="n" height="170px" radius="14px" /></div>
    <StatusMessage v-else-if="error" icon="alert" title="Adreslerin yüklenemedi" :text="errorMessage(error)" action-label="Yeniden dene" @action="refresh()" />
    <StatusMessage v-else-if="!addresses.length" icon="pin" title="Kayıtlı adresin yok" text="Siparişlerinde kullanmak için bir adres ekle." action-label="Adres Ekle" @action="openNew" />
    <ul v-else class="addresses">
      <li v-for="address in addresses" :key="address.id">
        <AddressCard :address="address">
          <BaseButton variant="outline" size="sm" @click="openEdit(address)"><BaseIcon name="edit" :size="16" />Düzenle</BaseButton>
          <BaseButton variant="plain" size="sm" :aria-label="`${address.title} adresini sil`" @click="deleting = address"><BaseIcon name="trash" :size="16" />Sil</BaseButton>
        </AddressCard>
      </li>
    </ul>
    <AddressModal :open="isModalOpen" :address="editing" :busy="isSaving" @close="isModalOpen = false" @submit="save" />
    <ConfirmDialog :open="!!deleting" :question="`${deleting?.title ?? ''} adresini silmek istediğine emin misin?`" @cancel="deleting = null" @confirm="confirmDelete" />
  </div>
</template>

<style scoped>
.addresses { display: grid; gap: 16px; }
@media (min-width: 768px) { .addresses { grid-template-columns: 1fr 1fr; } }
</style>
