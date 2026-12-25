<script setup lang="ts">
/** Sayfadan ayrılmadan giriş: yorum yazmak gibi işlemlerden açılır. */
const ui = useUiStore()
</script>

<template>
  <AppDialog :open="ui.overlay === 'login'" title="Giriş Yap" class="login-modal" @close="ui.close()">
    <LoginForm @success="ui.close()" />
    <p class="login-modal__register">Hesabın yok mu? <NuxtLink to="/kayit-ol">Üye Ol</NuxtLink></p>
  </AppDialog>
</template>

<style scoped>
.login-modal.dialog--center { width: min(440px, calc(100vw - 32px)); }
.login-modal__register { margin-top: 20px; font-size: 14px; text-align: center; }
.login-modal__register a { color: var(--red); font-weight: 600; }
</style>
