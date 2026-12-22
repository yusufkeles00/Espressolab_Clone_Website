<script setup lang="ts">
const toast = useToast()
const { values, errors, isValid, touch, validate, reset } = useFormValidation(
  { firstName: '', lastName: '', email: '', phone: '', subject: '', store: '', message: '' },
  { firstName: [required('Ad')], lastName: [required('Soyad')], email: [required('E-posta'), email], phone: [optional(phoneTr)], subject: [required('Konu')], message: [required('Mesaj'), minLength(10, 'Mesaj')] },
)
const subjects = asOptions(['Online sipariş', 'İade ve değişim', 'Mağaza deneyimi', 'Öneri', 'Diğer'])
const accepted = ref(false)
const isConsentMissing = ref(false)
const submit = (): void => {
  const valid = validate()
  isConsentMissing.value = !accepted.value
  if (!valid || !accepted.value) return
  toast.success('Form doğrulandı. Demo olduğu için mesaj gönderilmedi.')
  reset()
  accepted.value = false
}
const points = [{ id: 'merkez', name: `${SITE_NAME} Merkez Ofis`, lat: SITE_CONTACT.lat, lng: SITE_CONTACT.lng }]
usePageSeo(() => ({ title: 'İletişim', description: 'Adres, telefon ve iletişim formu.' }))
</script>

<template>
  <div class="container page">
    <BreadcrumbNav :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'İletişim' }]" />
    <BaseHeading :level="1" size="sm" tone="ink">İletişim</BaseHeading>
    <div class="contact__map"><StoreMap :points="points" label="Merkez ofis haritası" /></div>
    <ul class="contact__cards">
      <li><span class="contact__icon"><BaseIcon name="pin" :size="26" /></span><h2>Merkez Ofis</h2><p>{{ SITE_CONTACT.address }}<br>{{ SITE_CONTACT.city }}</p></li>
      <li><span class="contact__icon"><BaseIcon name="phone" :size="26" /></span><h2>Bize Ulaşın</h2><p>{{ SITE_CONTACT.phone }}<br>{{ SITE_CONTACT.email }}</p><BaseButton variant="outline" to="/kurumsal/iletisim#form">Formu Doldur</BaseButton></li>
      <li><span class="contact__icon"><BaseIcon name="chat" :size="26" /></span><h2>Sıkça Sorulan Sorular</h2><p>Merak ettiğin konunun cevabı hazır olabilir.</p><BaseButton variant="outline" to="/kurumsal/destek">Sorulara Git</BaseButton></li>
    </ul>
    <h2 id="form" class="contact__title">Bize Ulaşın</h2>
    <form novalidate @submit.prevent="submit">
      <FormField v-model="values.firstName" bare name="firstName" label="Ad" autocomplete="given-name" :error="errors.firstName" @blur="touch('firstName')" />
      <FormField v-model="values.lastName" bare name="lastName" label="Soyad" autocomplete="family-name" :error="errors.lastName" @blur="touch('lastName')" />
      <FormField v-model="values.email" bare name="email" label="E-posta" type="email" autocomplete="email" :error="errors.email" @blur="touch('email')" />
      <FormField v-model="values.phone" bare optional name="phone" label="Cep Telefonu" type="tel" inputmode="tel" autocomplete="tel" :error="errors.phone" @blur="touch('phone')" />
      <FormField v-model="values.subject" bare as="select" name="subject" label="Konu" :options="subjects" :error="errors.subject" @blur="touch('subject')" />
      <FormField v-model="values.store" bare optional name="store" label="Mağaza" />
      <FormField v-model="values.message" bare class="wide" as="textarea" name="message" label="Mesajınız" :error="errors.message" @blur="touch('message')" />
      <ConsentField v-model="accepted" class="wide" :invalid="isConsentMissing && !accepted" />
      <BaseSubmit :ready="isValid && accepted" class="wide contact__submit">Gönder</BaseSubmit>
    </form>
  </div>
</template>

<style scoped>
.contact__map { height: 384px; }
.contact__cards { display: grid; gap: 24px; }
.contact__cards li { display: flex; flex-direction: column; align-items: flex-start; min-height: 253px; padding: 24px; border-radius: 14px; background: #f9fafb; }
.contact__icon { display: grid; place-items: center; width: 48px; height: 48px; margin-bottom: 20px; border-radius: 12px; background: var(--red); color: #fff; }
.contact__cards h2 { margin-bottom: 6px; font-size: 18px; font-weight: 600; }
.contact__cards p { margin-bottom: 16px; color: #4a5565; font-size: 14px; }
.contact__cards .button { margin-top: auto; }
.contact__title { margin-top: 24px; font-size: 24px; font-weight: 600; scroll-margin-top: 150px; }
form { display: grid; gap: 16px; }
.contact__submit { justify-self: center; }
@media (min-width: 768px) { .contact__cards { grid-template-columns: repeat(3, 1fr); } form { grid-template-columns: 1fr 1fr; gap: 16px 24px; } .wide { grid-column: 1 / -1; } }
</style>
