<!-- Giriş, kayıt ve şifre sıfırlama: solda form, sağda fotoğraf -->
<template>
  <div class="auth">
    <div class="auth__side">
      <NuxtLink to="/alisveris" class="auth__logo" aria-label="Online mağaza ana sayfası"><BaseLogo caption="Online Mağaza" /></NuxtLink>
      <main id="icerik" class="auth__main"><slot /></main>
      <p class="auth__copy">© 2026 {{ SITE_NAME }}. Ders projesidir, gerçek satış yapılmaz.</p>
    </div>
    <div class="auth__image"><img src="/images/photos/pour.jpg" alt=""></div>
    <ToastStack />
  </div>
</template>

<style scoped>
.auth { display: grid; min-height: 100dvh; }
.auth__side { display: flex; flex-direction: column; padding: 24px var(--gutter); }
.auth__main { display: flex; flex: 1; flex-direction: column; justify-content: center; width: 100%; max-width: 352px; margin: 40px auto; }
.auth__copy { color: var(--muted); font-size: 12px; }
.auth__image { display: none; }
@media (min-width: 1024px) {
  .auth { grid-template-columns: 1fr minmax(0, 704px); }
  .auth__side { padding: 32px 48px; }
  .auth__image { display: block; position: sticky; top: 0; height: 100dvh; }
  .auth__image img { width: 100%; height: 100%; object-fit: cover; }
}
</style>
