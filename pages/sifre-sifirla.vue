<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
const { auth, resetPassword } = useAuth()
const { values, errors, isValid, touch, validate } = useFormValidation({ email: '' }, { email: [required('E-posta'), email] })
const isBusy = ref(false)
const failure = ref<string | null>(null)
const sentTo = ref('')

const submit = async (): Promise<void> => {
  failure.value = null
  if (!validate()) return
  isBusy.value = true
  failure.value = await resetPassword(values.email)
  isBusy.value = false
  if (!failure.value) sentTo.value = values.email.trim()
}
usePageSeo(() => ({ title: 'Şifremi Unuttum', description: 'Şifre sıfırlama bağlantısı iste.' }))
</script>

<template>
  <div class="auth-page">
    <h1>Şifremi Unuttum</h1>
    <template v-if="sentTo">
      <!-- Hesabın var olup olmadığı söylenmez; böylece kayıtlı e-postalar tahmin edilemez. -->
      <FormAlert kind="success">
        <b>{{ sentTo }}</b> adresine kayıtlı bir hesap varsa şifre sıfırlama bağlantısı gönderdik. Gelen kutunu ve gereksiz klasörünü kontrol et.
        <template v-if="auth.mode === 'local'"><br>Yerel demo modunda e-posta gönderilmez.</template>
      </FormAlert>
      <BaseButton variant="outline" to="/giris-yap" block>Giriş sayfasına dön</BaseButton>
    </template>
    <template v-else>
      <p class="auth-page__lead">Hesabının e-posta adresini yaz, şifreni yenilemen için bir bağlantı gönderelim.</p>
      <form class="auth-page__form" novalidate @submit.prevent="submit">
        <FormAlert v-if="failure">{{ failure }}</FormAlert>
        <FormField v-model="values.email" name="email" label="E-posta" type="email" inputmode="email" autocomplete="email" :error="errors.email" @blur="touch('email')" />
        <BaseSubmit :ready="isValid" :busy="isBusy" block>{{ isBusy ? 'Gönderiliyor...' : 'Bağlantı Gönder' }}</BaseSubmit>
      </form>
    </template>
    <p class="auth-page__switch"><NuxtLink to="/giris-yap">Giriş Yap</NuxtLink></p>
  </div>
</template>
