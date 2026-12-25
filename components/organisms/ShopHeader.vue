<script setup lang="ts">
const cart = useCartStore()
const favorites = useFavoritesStore()
const ui = useUiStore()
const toast = useToast()
const auth = useAuthStore()
/** Mobilde arama alanı büyüteçle açılır */
const isSearchOpen = ref(false)
</script>

<template>
  <header class="header">
    <div class="container header__inner">
      <NuxtLink to="/alisveris" class="header__logo" aria-label="Online mağaza ana sayfası"><BaseLogo caption="Online Mağaza" /></NuxtLink>
      <div class="header__search" :class="{ 'is-open': isSearchOpen }"><HeaderSearch /></div>
      <nav class="header__links" aria-label="Kullanıcı menüsü">
        <button type="button" class="header__link header__toggle" aria-label="Aramayı aç" :aria-expanded="isSearchOpen" @click="isSearchOpen = !isSearchOpen"><BaseIcon name="search" /></button>
        <NuxtLink to="/" class="header__link header__link--text"><BaseIcon name="bean" /><span>Kurumsal</span></NuxtLink>
        <!-- Oturum bilgisi yalnızca tarayıcıda bilinir; sunucu çıktısı misafir görünümüdür. -->
        <ClientOnly>
          <NuxtLink v-if="auth.isSignedIn" to="/hesabim" class="header__link"><BaseIcon name="user" /><span>Hesabım</span></NuxtLink>
          <NuxtLink v-else to="/giris-yap" class="header__link"><BaseIcon name="user" /><span>Giriş Yap / Üye Ol</span></NuxtLink>
          <template #fallback><NuxtLink to="/giris-yap" class="header__link"><BaseIcon name="user" /><span>Giriş Yap / Üye Ol</span></NuxtLink></template>
        </ClientOnly>
        <NuxtLink :to="categoryPath('hediyelik')" class="header__link"><BaseIcon name="gift" /><span>Hediyelik</span></NuxtLink>
        <NuxtLink to="/hesabim/favorilerim" class="header__link header__link--favorites" :aria-label="`Favorilerim, ${favorites.count} ürün`"><BaseIcon name="heart" /><BaseCounter :value="favorites.count" class="header__counter" /></NuxtLink>
        <button type="button" class="header__link" :aria-label="`Sepeti aç, ${cart.count} ürün`" @click="ui.open('mini-cart')"><BaseIcon name="cart" :size="24" /><BaseCounter :value="cart.count" class="header__counter" /></button>
        <LanguageSwitch @unavailable="toast.info('İngilizce çeviri bu sürümde yok.')" />
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header { border-bottom: 1px solid var(--line); background: #fff; }
.header__inner { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; min-height: 58px; padding-block: 8px; }
.header__logo { margin-right: auto; }
.header__search { display: none; order: 1; flex: 0 0 100%; }
.header__search.is-open { display: block; }
.header__links { display: flex; align-items: center; gap: 12px; }
.header__link { position: relative; display: inline-flex; align-items: center; gap: 6px; min-height: 40px; font-size: 14px; white-space: nowrap; }
.header__link:hover { color: var(--red); }
.header__link span:not(.header__counter) { display: none; }
.header__link--favorites { display: none; }
.header__counter { position: absolute; top: -2px; right: -9px; }
.header__links :deep(.language .dropdown__trigger) { padding: 0; border: 0; }
.header__links :deep(.language .dropdown__trigger > span), .header__links :deep(.language .dropdown__trigger > .icon) { display: none; }
@media (min-width: 420px) { .header__link--text span { display: inline !important; } }
@media (min-width: 1024px) {
  .header { border: 0; }
  .header__inner { flex-wrap: nowrap; gap: 16px; min-height: 104px; }
  .header__logo { margin: 0; }
  .header__search { display: block; order: 0; flex: 1; }
  .header__toggle { display: none; }
  .header__links { gap: 14px; }
  .header__link span:not(.header__counter) { display: inline; }
  .header__link--favorites { display: inline-flex; }
  .header__links :deep(.language .dropdown__trigger) { padding: 4px 10px 4px 5px; border: 1px solid #d1d5dc; }
  .header__links :deep(.language .dropdown__trigger > span), .header__links :deep(.language .dropdown__trigger > .icon) { display: inline; }
}
</style>
