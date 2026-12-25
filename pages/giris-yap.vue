<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
const route = useRoute()
const done = async (): Promise<void> => { await navigateTo(safeRedirect(route.query.redirect)) }
usePageSeo(() => ({ title: 'Giriş Yap', description: 'Hesabına giriş yap.' }))
</script>

<template>
  <div class="auth-page">
    <h1>Giriş Yap</h1>
    <p class="auth-page__lead">Siparişlerini takip etmek ve sepetini her cihazda görmek için giriş yap.</p>
    <LoginForm @success="done" />
    <p class="auth-page__switch">Hesabın yok mu? <NuxtLink :to="{ path: '/kayit-ol', query: route.query }">Üye Ol</NuxtLink></p>
  </div>
</template>
