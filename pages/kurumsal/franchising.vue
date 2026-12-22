<script setup lang="ts">
const toast = useToast()
const { values, errors, isValid, touch, validate, reset } = useFormValidation(
  {
    firstName: '', lastName: '', gender: '', homeCountry: '', homeCity: '', homeDistrict: '', education: '', email: '', phone: '', job: '',
    country: '', city: '', district: '', quarter: '', ownership: '', rent: '', area: '', garden: '', gardenArea: '', location: '', operation: '', budget: '', note: '',
  },
  {
    firstName: [required('Ad')], lastName: [required('Soyad')], email: [required('E-posta'), email], phone: [required('Cep telefonu'), phoneTr],
    country: [required('Ülke')], city: [required('İl')], district: [required('İlçe')], quarter: [required('Semt')],
    ownership: [required('Mülkiyet durumu')], rent: [required('Kira tutarı')], area: [required('Toplam m²')], garden: [required('Bahçe durumu')],
  },
)
const accepted = ref(false)
const isConsentMissing = ref(false)
const submit = (): void => {
  const valid = validate()
  isConsentMissing.value = !accepted.value
  if (!valid || !accepted.value) return
  toast.success('Başvuru formu doğrulandı. Demo olduğu için gönderilmedi.')
  reset()
  accepted.value = false
}
usePageSeo(() => ({ title: 'Franchising Başvuru Formu', description: 'Kendi mağazanı açmak için başvuru formu.' }))
</script>

<template>
  <div class="container page franchising">
    <BreadcrumbNav :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Franchising' }]" />
    <h1>FRANCHISING BAŞVURU FORMU</h1>
    <form novalidate @submit.prevent="submit">
      <h2 id="personal">Kişisel Bilgiler</h2>
      <div role="group" aria-labelledby="personal">
        <FormField v-model="values.firstName" bare name="firstName" label="Ad" autocomplete="given-name" :error="errors.firstName" @blur="touch('firstName')" />
        <FormField v-model="values.lastName" bare name="lastName" label="Soyad" autocomplete="family-name" :error="errors.lastName" @blur="touch('lastName')" />
        <FormField v-model="values.gender" bare optional as="select" name="gender" label="Cinsiyet" :options="genderOptions" />
        <FormField v-model="values.homeCountry" bare optional as="select" name="homeCountry" label="Ülke" :options="countryOptions" />
        <FormField v-model="values.homeCity" bare optional as="select" name="homeCity" label="İl" :options="cityOptions" />
        <FormField v-model="values.homeDistrict" bare optional name="homeDistrict" label="İlçe" />
        <FormField v-model="values.education" bare optional class="wide" as="select" name="education" label="Öğrenim Durumunuz" :options="educationOptions" />
        <FormField v-model="values.email" bare name="email" label="E-posta" type="email" autocomplete="email" :error="errors.email" @blur="touch('email')" />
        <FormField v-model="values.phone" bare name="phone" label="Cep Telefonu" type="tel" inputmode="tel" autocomplete="tel" :error="errors.phone" @blur="touch('phone')" />
      </div>
      <h2 id="job">İş Bilgileri</h2>
      <div role="group" aria-labelledby="job"><FormField v-model="values.job" bare optional class="wide" name="job" label="Yapılmakta Olunan İş" /></div>
      <h2 id="location">Mağaza Lokasyonu</h2>
      <div role="group" aria-labelledby="location">
        <FormField v-model="values.country" bare as="select" name="country" label="Ülke" :options="countryOptions" :error="errors.country" @blur="touch('country')" />
        <FormField v-model="values.city" bare as="select" name="city" label="İl" :options="cityOptions" :error="errors.city" @blur="touch('city')" />
        <FormField v-model="values.district" bare name="district" label="İlçe" :error="errors.district" @blur="touch('district')" />
        <FormField v-model="values.quarter" bare name="quarter" label="Semt" :error="errors.quarter" @blur="touch('quarter')" />
        <FormField v-model="values.ownership" bare as="select" name="ownership" label="Mülkiyet Durumu" :options="asOptions(['Mülk sahibi', 'Kiracı', 'Henüz belirlenmedi'])" :error="errors.ownership" @blur="touch('ownership')" />
        <FormField v-model="values.rent" bare name="rent" label="Kira Tutarı" inputmode="numeric" :error="errors.rent" @blur="touch('rent')" />
        <FormField v-model="values.area" bare name="area" label="Toplam m²" inputmode="numeric" :error="errors.area" @blur="touch('area')" />
        <FormField v-model="values.garden" bare as="select" name="garden" label="Bahçe Durumu" :options="asOptions(['Var', 'Yok'])" :error="errors.garden" @blur="touch('garden')" />
        <FormField v-model="values.gardenArea" bare optional class="wide" name="gardenArea" label="Bahçe m²" inputmode="numeric" />
        <FormField v-model="values.location" bare optional class="wide" as="textarea" name="location" label="Lokasyon hakkında bilgi" />
      </div>
      <h2 id="invest">Yatırım Bilgileri</h2>
      <div role="group" aria-labelledby="invest">
        <FormField v-model="values.operation" bare optional as="select" name="operation" label="Mağaza İşletme Tercihi" :options="asOptions(['Kendim işleteceğim', 'Ortakla', 'Profesyonel yönetici ile'])" />
        <FormField v-model="values.budget" bare optional name="budget" label="Yatırım Miktarı" inputmode="numeric" />
        <FormField v-model="values.note" bare optional class="wide" as="textarea" name="note" label="Eklemek istedikleriniz" />
      </div>
      <ConsentField v-model="accepted" :invalid="isConsentMissing && !accepted" />
      <BaseSubmit :ready="isValid && accepted">Gönder</BaseSubmit>
    </form>
  </div>
</template>

<style scoped>
.franchising { --container: 1156px; }
h1 { font-size: 24px; font-weight: 600; line-height: 36px; }
h2 { margin-top: 8px; font-size: 18px; font-weight: 600; line-height: 27px; }
form { display: flex; flex-direction: column; gap: 16px; }
form > div[role='group'] { display: grid; gap: 16px; }
@media (min-width: 768px) { form > div[role='group'] { grid-template-columns: 1fr 1fr; gap: 16px 24px; } .wide { grid-column: 1 / -1; } }
</style>
