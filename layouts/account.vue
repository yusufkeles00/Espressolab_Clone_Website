<!-- Hesabım sayfaları: mağaza üst alanı, solda hesap menüsü -->
<template>
  <div>
    <a href="#icerik" class="skip-link">İçeriğe geç</a>
    <AnnouncementBar message="750 TL VE ÜZERİ SİPARİŞLERİNİZDE ÜCRETSİZ KARGO!" />
    <ShopHeader />
    <div class="container account">
      <AccountNav />
      <main id="icerik" class="account__main"><slot /></main>
    </div>
    <SiteFooter variant="shop" />
    <MiniCartDrawer />
    <QuickViewModal />
    <ToastStack />
  </div>
</template>

<style scoped>
.account { display: grid; grid-template-columns: minmax(0, 1fr); gap: 24px; padding-block: 24px 64px; }
.account__main { min-width: 0; }
@media (min-width: 1024px) { .account { grid-template-columns: 264px minmax(0, 1fr); gap: 40px; padding-top: 48px; } }
</style>
