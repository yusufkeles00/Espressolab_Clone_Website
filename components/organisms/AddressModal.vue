<script setup lang="ts">
import type { Address, AddressInput } from '~/types'

/** Adres ekleme ve düzenleme penceresi. Kaydetmeyi çağıran sayfa yapar. */
const props = defineProps<{ open: boolean; address: Address | null; busy: boolean }>()
const emit = defineEmits<{ close: []; submit: [input: AddressInput] }>()

const { values, errors, isValid, touch, validate, reset } = useFormValidation(
  { title: '', fullName: '', phone: '', city: '', district: '', line: '', postalCode: '' },
  {
    title: [required('Adres başlığı')], fullName: [required('Ad soyad')], phone: [required('Telefon'), phoneTr],
    city: [required('İl')], district: [required('İlçe')], line: [required('Açık adres'), minLength(10, 'Açık adres')],
    postalCode: [optional((v) => (/^\d{5}$/.test(v.trim()) ? null : 'Posta kodu 5 haneli olmalı.'))],
  },
)

// Pencere her açıldığında form ya boşalır ya da düzenlenen adresle dolar.
watch(() => props.open, (isOpen) => {
  if (!isOpen) return
  reset()
  if (props.address) {
    const { id: _id, ...rest } = props.address
    Object.assign(values, rest)
  }
})

const submit = (): void => {
  if (!validate()) return
  emit('submit', {
    title: values.title.trim(), fullName: values.fullName.trim(), phone: values.phone.replace(/\s/g, ''), city: values.city,
    district: values.district.trim(), line: values.line.trim(), postalCode: values.postalCode.trim(),
  })
}
</script>

<template>
  <AppDialog :open="open" :title="address ? 'Adresi Düzenle' : 'Yeni Adres Ekle'" class="address-modal" @close="emit('close')">
    <form class="address-form" novalidate @submit.prevent="submit">
      <FormField v-model="values.title" class="wide" name="title" label="Adres başlığı" placeholder="Ev, İş..." :error="errors.title" @blur="touch('title')" />
      <FormField v-model="values.fullName" name="fullName" label="Ad soyad" autocomplete="name" :error="errors.fullName" @blur="touch('fullName')" />
      <FormField v-model="values.phone" name="phone" label="Telefon" type="tel" inputmode="tel" autocomplete="tel" placeholder="05XX XXX XX XX" :error="errors.phone" @blur="touch('phone')" />
      <FormField v-model="values.city" as="select" name="city" label="İl" :options="cityOptions" :error="errors.city" @blur="touch('city')" />
      <FormField v-model="values.district" name="district" label="İlçe" autocomplete="address-level2" :error="errors.district" @blur="touch('district')" />
      <FormField v-model="values.line" class="wide" as="textarea" name="line" label="Açık adres" placeholder="Mahalle, cadde, sokak, bina ve daire no" :error="errors.line" @blur="touch('line')" />
      <FormField v-model="values.postalCode" name="postalCode" label="Posta kodu" optional inputmode="numeric" autocomplete="postal-code" :maxlength="5" :error="errors.postalCode" @blur="touch('postalCode')" />
      <div class="wide address-form__actions">
        <BaseButton variant="outline" @click="emit('close')">Vazgeç</BaseButton>
        <BaseButton type="submit" :loading="busy">{{ busy ? 'Kaydediliyor...' : 'Kaydet' }}</BaseButton>
      </div>
      <p class="sr-only" aria-live="polite">{{ isValid ? 'Form hazır' : '' }}</p>
    </form>
  </AppDialog>
</template>

<style scoped>
.address-modal.dialog--center { width: min(640px, calc(100vw - 32px)); }
.address-form { display: grid; gap: 16px; }
.address-form__actions { display: flex; justify-content: flex-end; gap: 12px; }
@media (min-width: 640px) { .address-form { grid-template-columns: 1fr 1fr; } .wide { grid-column: 1 / -1; } }
</style>
