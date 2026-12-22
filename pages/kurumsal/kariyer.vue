<script setup lang="ts">
const toast = useToast()
const { values, errors, isValid, touch, validate, reset } = useFormValidation(
  { name: '', birthDate: '', email: '', gender: '', city: '', phone: '', education: '', position: '', experience: '', note: '' },
  { name: [required('Ad soyad')], birthDate: [required('Doğum tarihi')], email: [required('E-posta'), email], phone: [required('Cep telefonu'), phoneTr], position: [required('Pozisyon')] },
)
const cv = ref<File | null>(null)
const accepted = ref(false)
const isConsentMissing = ref(false)
const submit = (): void => {
  const valid = validate()
  isConsentMissing.value = !accepted.value
  if (!valid || !accepted.value) return
  toast.success('Başvuru formu doğrulandı. Demo olduğu için gönderilmedi.')
  reset()
  cv.value = null
  accepted.value = false
}
usePageSeo(() => ({ title: 'Kariyer', description: 'Barista, kavurma ve ofis ekiplerine başvuru formu.', image: '/images/photos/barista.jpg' }))
</script>

<template>
  <div class="container page">
    <div class="career__hero"><BaseImage src="/images/photos/barista.jpg" alt="" fit="cover" ratio="auto" eager /><BaseHeading :level="1">Kahve seven bir ekibe katıl</BaseHeading></div>
    <div class="career__links"><a href="#basvuru">Mağaza Ekibi</a><a href="#basvuru">Merkez Ofis ve Kavurma</a></div>
    <p class="career__intro">Barista olarak başlayıp kavurma ekibine geçen de var, ofisten atölyeye inen de. Deneyimin olmasa da merakın varsa eğitimi birlikte planlıyoruz. Aşağıdaki formu doldur, uygun bir pozisyon açıldığında seninle iletişime geçelim.</p>
    <h2 id="basvuru">Genel Başvuru Formu</h2>
    <form novalidate @submit.prevent="submit">
      <FormField v-model="values.name" bare name="name" label="Ad Soyad" autocomplete="name" :error="errors.name" @blur="touch('name')" />
      <FormField v-model="values.birthDate" bare name="birthDate" label="Doğum Tarihi" placeholder="Doğum Tarihi* (GG.AA.YYYY)" inputmode="numeric" autocomplete="bday" :error="errors.birthDate" @blur="touch('birthDate')" />
      <FormField v-model="values.email" bare name="email" label="E-posta" type="email" autocomplete="email" :error="errors.email" @blur="touch('email')" />
      <FormField v-model="values.gender" bare optional as="select" name="gender" label="Cinsiyet" :options="genderOptions" />
      <FormField v-model="values.city" bare optional as="select" name="city" label="Yaşadığın İl" :options="cityOptions" />
      <FormField v-model="values.phone" bare name="phone" label="Cep Telefonu" type="tel" inputmode="tel" autocomplete="tel" :error="errors.phone" @blur="touch('phone')" />
      <FormField v-model="values.education" bare optional as="select" name="education" label="Öğrenim Durumu" :options="educationOptions" />
      <FormField v-model="values.position" bare name="position" label="Pozisyon" :error="errors.position" @blur="touch('position')" />
      <FormField v-model="values.experience" bare optional name="experience" label="Tecrübe Yılı" inputmode="numeric" />
      <FormField v-model="values.note" bare optional class="wide career__note" as="textarea" name="note" label="Kendinden bahset" />
      <FileDropzone v-model="cv" class="wide" label="CV'ni sürükle bırak veya seç" :extensions="['.pdf', '.docx']" :max-mb="5"><small>PDF ya da Docx (maks. 5 mb)</small></FileDropzone>
      <ConsentField v-model="accepted" class="wide" :invalid="isConsentMissing && !accepted" />
      <BaseSubmit :ready="isValid && accepted" class="wide career__submit">Gönder</BaseSubmit>
    </form>
  </div>
</template>

<style scoped>
.career__hero { position: relative; display: grid; place-items: center; height: 280px; border-radius: 14px; overflow: hidden; }
.career__hero :deep(.image) { position: absolute; inset: 0; height: 100%; }
.career__hero::after { content: ''; position: absolute; inset: 0; background: rgb(0 0 0 / 50%); }
.career__hero :deep(.heading) { position: relative; z-index: 1; padding: 16px; color: #fff; text-align: center; }
.career__links { display: flex; flex-wrap: wrap; justify-content: center; gap: 16px; }
.career__links a { display: grid; place-items: center; min-width: 240px; min-height: 56px; padding: 8px 28px; border: 1px solid #d1d5dc; border-radius: 40px; font-weight: 600; }
.career__links a:hover { border-color: var(--red); color: var(--red); }
.career__intro { font-size: 18px; line-height: 1.6; text-align: center; }
h2 { font-size: 24px; font-weight: 600; scroll-margin-top: 150px; }
form { display: grid; gap: 16px; }
form :deep(input:not([type='checkbox'], [type='file'])), form :deep(select) { height: 50px; border-radius: 10px; }
form :deep(textarea) { min-height: 122px; border-radius: 10px; }
.career__submit { justify-self: center; }
@media (min-width: 768px) {
  form { grid-template-columns: repeat(3, 1fr); gap: 16px 24px; }
  .wide { grid-column: 1 / -1; }
  .career__hero { height: 473px; }
  .career__intro { font-size: 20px; }
  h2 { font-size: 30px; }
}
</style>
