<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const isMissing = computed(() => props.error.statusCode === 404)
useHead({ title: () => `${isMissing.value ? 'Sayfa bulunamadı' : 'Bir sorun oluştu'} | ${SITE_NAME}` })
</script>

<template>
  <NuxtLayout name="default">
    <section class="container error">
      <p class="error__code">{{ error.statusCode }}</p>
      <h1>{{ isMissing ? 'Üzgünüz, aradığınız sayfa bulunamadı.' : 'Bir sorun oluştu, sayfa şu an açılamıyor.' }}</h1>
      <BaseButton size="lg" class="error__back" @click="clearError({ redirect: '/' })">Anasayfaya Dön</BaseButton>
    </section>
  </NuxtLayout>
</template>

<style scoped>
.error { display: flex; flex-direction: column; align-items: center; gap: 24px; padding-block: 72px 96px; text-align: center; }
.error__code { color: #d1d5dc; font-size: clamp(120px, 20vw, 220px); font-weight: 700; line-height: 1; }
.error h1 { font-size: 20px; font-weight: 600; }
.error__back { width: 360px; max-width: 100%; }
</style>
