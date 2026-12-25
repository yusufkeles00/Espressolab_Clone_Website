<script setup lang="ts">
import type { UserProfile } from '~/types'

definePageMeta({ layout: 'account', middleware: 'auth' })
const auth = useAuthStore()
const toast = useToast()
const { values, errors, isValid, touch, validate } = useFormValidation(
  { firstName: '', lastName: '', phone: '' },
  { firstName: [required('Ad')], lastName: [required('Soyad')], phone: [optional(phoneTr)] },
)

const { data: profile, status, error, refresh } = useAsyncData('profile', () => useBackend().getProfile(auth.user?.uid ?? ''), { server: false })
// Profil belgesi yoksa (örn. hesap Firebase konsolundan açıldıysa) ad, oturumdaki addan doldurulur.
watch(profile, (value) => {
  const [first = '', ...rest] = (auth.user?.displayName ?? '').split(' ')
  values.firstName = value?.firstName ?? first
  values.lastName = value?.lastName ?? rest.join(' ')
  values.phone = value?.phone ?? ''
}, { immediate: true })

const isSaving = ref(false)
const save = async (): Promise<void> => {
  const user = auth.user
  if (!user || !validate()) return
  isSaving.value = true
  try {
    const next: UserProfile = {
      firstName: values.firstName.trim(), lastName: values.lastName.trim(), phone: values.phone.replace(/\s/g, ''),
      email: user.email, createdAt: profile.value?.createdAt ?? new Date().toISOString(),
    }
    const displayName = `${next.firstName} ${next.lastName}`
    await Promise.all([useBackend().saveProfile(user.uid, next), useBackend().updateDisplayName(displayName)])
    auth.setUser({ ...user, displayName })
    profile.value = next
    toast.success('Bilgilerin güncellendi.')
  } catch (failure) {
    toast.error(errorMessage(failure))
  } finally {
    isSaving.value = false
  }
}
usePageSeo(() => ({ title: 'Profilim', description: 'Hesap bilgilerin' }))
</script>

<template>
  <div>
    <div class="panel-head"><h1>Profilim</h1></div>
    <div v-if="status === 'pending'" class="profile__loading"><BaseSkeleton v-for="n in 3" :key="n" height="56px" radius="12px" /></div>
    <StatusMessage v-else-if="error" icon="alert" title="Bilgilerin yüklenemedi" :text="errorMessage(error)" action-label="Yeniden dene" @action="refresh()" />
    <form v-else class="panel profile" novalidate @submit.prevent="save">
      <h2>Kişisel Bilgiler</h2>
      <div class="profile__grid">
        <FormField v-model="values.firstName" name="firstName" label="Ad" autocomplete="given-name" :error="errors.firstName" @blur="touch('firstName')" />
        <FormField v-model="values.lastName" name="lastName" label="Soyad" autocomplete="family-name" :error="errors.lastName" @blur="touch('lastName')" />
        <FormField v-model="values.phone" name="phone" label="Cep telefonu" optional type="tel" inputmode="tel" autocomplete="tel" :error="errors.phone" @blur="touch('phone')" />
        <div class="profile__email"><span>E-posta</span><strong>{{ auth.user?.email }}</strong><small>Giriş adresin değiştirilemez.</small></div>
      </div>
      <BaseSubmit :ready="isValid" :busy="isSaving">{{ isSaving ? 'Kaydediliyor...' : 'Kaydet' }}</BaseSubmit>
      <p v-if="profile?.createdAt" class="profile__since">Üyelik tarihi: {{ formatDate(profile.createdAt) }}</p>
    </form>
  </div>
</template>

<style scoped>
.profile { display: flex; flex-direction: column; gap: 20px; }
.profile :deep(.submit) { align-self: flex-start; }
.profile__grid { display: grid; gap: 16px; }
.profile__email { display: flex; flex-direction: column; gap: 4px; font-size: 14px; }
.profile__email span { font-size: 13px; font-weight: 600; }
.profile__email strong { display: flex; align-items: center; min-height: 48px; padding-inline: 14px; border-radius: 16px; background: var(--surface-2); font-weight: 400; }
.profile__email small, .profile__since { color: var(--muted); font-size: 13px; }
.profile__loading { display: flex; flex-direction: column; gap: 12px; }
@media (min-width: 768px) { .profile__grid { grid-template-columns: 1fr 1fr; } }
</style>
