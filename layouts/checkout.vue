<!-- Ödeme adımları: dikkat dağıtmamak için menü ve arama yok -->
<template>
  <div class="checkout">
    <a href="#icerik" class="skip-link">İçeriğe geç</a>
    <header class="checkout__header">
      <div class="container checkout__bar">
        <NuxtLink to="/alisveris" aria-label="Online mağaza ana sayfası"><BaseLogo caption="Online Mağaza" /></NuxtLink>
        <p><BaseIcon name="lock" :size="18" />Güvenli Ödeme <small>(simülasyon)</small></p>
      </div>
    </header>
    <main id="icerik" class="checkout__main"><slot /></main>
    <footer class="checkout__footer">
      <div class="container">
        <NuxtLink to="/alisveris/on-bilgilendirme-formu">Ön Bilgilendirme Formu</NuxtLink>
        <NuxtLink to="/alisveris/mesafeli-satis-sozlesmesi">Mesafeli Satış Sözleşmesi</NuxtLink>
        <NuxtLink to="/alisveris/iptal-ve-iade-sartlari">İptal ve İade Şartları</NuxtLink>
        <p class="checkout__notice">© 2026 {{ SITE_NAME }}. {{ SITE_NOTICE }}</p>
      </div>
    </footer>
    <ToastStack />
  </div>
</template>

<style scoped>
.checkout { display: flex; flex-direction: column; min-height: 100dvh; background: #f9fafb; }
.checkout__header { border-bottom: 1px solid var(--line); background: #fff; }
.checkout__bar { display: flex; align-items: center; justify-content: space-between; min-height: 72px; }
.checkout__bar p { display: flex; align-items: center; gap: 6px; color: #01622f; font-size: 14px; font-weight: 600; }
.checkout__bar small { color: var(--muted); font-weight: 400; }
.checkout__main { flex: 1; padding-block: 24px 56px; }
.checkout__footer { padding-block: 20px; border-top: 1px solid var(--line); background: #fff; font-size: 12px; }
.checkout__footer .container { display: flex; flex-wrap: wrap; gap: 8px 20px; }
.checkout__footer a:hover { color: var(--red); }
.checkout__notice { flex-basis: 100%; color: var(--muted); line-height: 1.5; }
@media (max-width: 767px) { .checkout__bar small { display: none; } }
</style>
