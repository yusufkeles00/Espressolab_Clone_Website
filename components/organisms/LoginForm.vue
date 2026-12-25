<script setup lang="ts">
const emit = defineEmits<{ success: [] }>()
const { auth, signIn } = useAuth()
const { values, errors, isValid, touch, validate } = useFormValidation(
  { email: '', password: '' },
  { email: [required('E-posta'), email], password: [required('Şifre')] },
)
const isBusy = ref(false)
const failure = ref<string | null>(null)

const submit = async (): Promise<void> => {
  failure.value = null
  if (!validate()) return
  isBusy.value = true
  failure.value = await signIn(values.email, values.password)
  isBusy.value = false
  if (!failure.value) emit('success')
}
</script>

<template>
  <form class="login" novalidate @submit.prevent="submit">
    <FormAlert v-if="failure">{{ failure }}</FormAlert>
    <FormField v-model="values.email" name="email" label="E-posta" type="email" autocomplete="email" inputmode="email" :error="errors.email" @blur="touch('email')" />
    <PasswordField v-model="values.password" name="password" label="Şifre" autocomplete="current-password" :error="errors.password" @blur="touch('password')" />
    <NuxtLink to="/sifre-sifirla" class="login__forgot">Şifremi unuttum</NuxtLink>
    <BaseSubmit :ready="isValid" :busy="isBusy" block>{{ isBusy ? 'Giriş yapılıyor...' : 'Giriş Yap' }}</BaseSubmit>
    <FormAlert v-if="auth.mode === 'local'" kind="info">
      Firebase ayarı bulunamadığı için yerel demo modu açık; hesaplar yalnızca bu tarayıcıda tutulur.
      Demo hesap: <b>demo@example.com</b> / <b>demo1234</b>
    </FormAlert>
  </form>
</template>

<style scoped>
.login { display: flex; flex-direction: column; gap: 16px; }
.login__forgot { align-self: flex-end; margin-top: -6px; color: var(--red); font-size: 14px; font-weight: 500; }
.login__forgot:hover { text-decoration: underline; }
</style>
