<!-- Online mağaza: arama çubuklu üst alan, mini sepet ve hızlı bakış -->
<template>
  <div>
    <a href="#icerik" class="skip-link">İçeriğe geç</a>
    <AnnouncementBar message="750 TL VE ÜZERİ SİPARİŞLERİNİZDE ÜCRETSİZ KARGO!" />
    <ShopHeader />
    <main id="icerik"><slot /></main>
    <SiteFooter variant="shop" />
    <MiniCartDrawer />
    <QuickViewModal />
    <LoginModal />
    <ToastStack />
  </div>
</template>
