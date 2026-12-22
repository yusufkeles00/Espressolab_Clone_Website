<!-- Kurumsal sayfalar: menülü üst alan + alt bilgi -->
<template>
  <div class="corporate">
    <a href="#icerik" class="skip-link">İçeriğe geç</a>
    <AnnouncementBar message="750 TL VE ÜZERİ SİPARİŞLERİNİZDE ÜCRETSİZ KARGO!" />
    <CorporateHeader />
    <main id="icerik"><slot /></main>
    <SiteFooter variant="corporate" />
    <MobileMenuDrawer />
    <MiniCartDrawer />
    <ToastStack />
  </div>
</template>

<style scoped>
/* Kurumsal sayfalar mağazadan biraz daha geniş bir kapsayıcı kullanır */
.corporate { --container: 1216px; }
</style>
