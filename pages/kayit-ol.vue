<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
const route = useRoute()
const { signUp } = useAuth()
const password = ref('')
const { values, errors, isValid, touch, validate } = useFormValidation(
  { firstName: '', lastName: '', email: '', phone: '', password: '', passwordAgain: '' },
  {
    firstName: [required('Ad')], lastName: [required('Soyad')], email: [required('E-posta'), email], phone: [optional(phoneTr)],
    password: [required('Şifre'), minLength(6, 'Şifre')],
    passwordAgain: [required('Şifre tekrarı'), sameAs(() => password.value, 'Şifreler aynı değil.')],
  },
)
// Şifre tekrarı kuralı formun kendi değerine bakamadığı için ayrı tutulur.
watch(() => values.password, (value) => { password.value = value })
const accepted = ref(false)
const isConsentMissing = ref(false)
const isBusy = ref(false)
const failure = ref<string | null>(null)

const submit = async (): Promise<void> => {
  failure.value = null
  const valid = validate()
  isConsentMissing.value = !accepted.value
  if (!valid || !accepted.value) return
  isBusy.value = true
  failure.value = await signUp({ firstName: values.firstName.trim(), lastName: values.lastName.trim(), email: values.email.trim(), phone: values.phone.replace(/\s/g, ''), password: values.password })
  isBusy.value = false
  if (!failure.value) await navigateTo(safeRedirect(route.query.redirect))
}
usePageSeo(() => ({ title: 'Üye Ol', description: 'Yeni hesap oluştur.' }))
</script>

<template>
  <div class="auth-page">
    <h1>Üye Ol</h1>
    <p class="auth-page__lead">Birkaç bilgiyle hesabını oluştur, siparişlerini ve adreslerini tek yerden yönet.</p>
    <form class="auth-page__form" novalidate @submit.prevent="submit">
      <FormAlert v-if="failure">{{ failure }}</FormAlert>
      <div class="auth-page__row">
        <FormField v-model="values.firstName" name="firstName" label="Ad" autocomplete="given-name" :error="errors.firstName" @blur="touch('firstName')" />
        <FormField v-model="values.lastName" name="lastName" label="Soyad" autocomplete="family-name" :error="errors.lastName" @blur="touch('lastName')" />
      </div>
      <FormField v-model="values.email" name="email" label="E-posta" type="email" inputmode="email" autocomplete="email" :error="errors.email" @blur="touch('email')" />
      <FormField v-model="values.phone" name="phone" label="Cep telefonu" optional type="tel" inputmode="tel" autocomplete="tel" placeholder="05XX XXX XX XX" :error="errors.phone" @blur="touch('phone')" />
      <PasswordField v-model="values.password" name="password" label="Şifre" autocomplete="new-password" hint="En az 6 karakter" :error="errors.password" @blur="touch('password')" />
      <PasswordField v-model="values.passwordAgain" name="passwordAgain" label="Şifre tekrarı" autocomplete="new-password" :error="errors.passwordAgain" @blur="touch('passwordAgain')" />
      <ConsentField v-model="accepted" :invalid="isConsentMissing && !accepted" />
      <BaseSubmit :ready="isValid && accepted" :busy="isBusy" block>{{ isBusy ? 'Hesap oluşturuluyor...' : 'Üye Ol' }}</BaseSubmit>
    </form>
    <p class="auth-page__switch">Zaten üye misin? <NuxtLink :to="{ path: '/giris-yap', query: route.query }">Giriş Yap</NuxtLink></p>
  </div>
</template>
