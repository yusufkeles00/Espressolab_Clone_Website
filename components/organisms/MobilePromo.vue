<script setup lang="ts">
/** Telefon görünümünde mağaza tanıtımı. Ekran görüntüsü yerine canlı bileşenlerle çizilir. */
const perks = ['Son sepetin kaldığın yerde bekler', 'Favorilerin tek dokunuş uzakta', 'Sana en yakın mağazayı haritada gör']
</script>

<template>
  <section class="mobile-promo">
    <div class="container mobile-promo__inner">
      <div class="phone" aria-hidden="true">
        <div class="phone__screen">
          <div class="phone__bar"><span>14:36</span><i /></div>
          <div class="phone__hello"><BaseIcon name="user" :size="26" /><span>Merhaba,<br><b>Kahvesever</b></span><BaseIcon name="cart" :size="18" /></div>
          <div class="phone__card"><span>Bu ay içtiğin kahve</span><b>9 / 10</b><small>Bir kahve sonra ikramın hazır</small></div>
          <div class="phone__tiles"><img src="/images/categories/kahve.webp" alt=""><img src="/images/categories/tumbler.webp" alt=""><img src="/images/categories/caylar.webp" alt=""></div>
        </div>
      </div>
      <div class="mobile-promo__text">
        <BaseHeading tone="ink">Kahve keyfin cebinde</BaseHeading>
        <p>Mağaza telefonda da aynı hızda çalışır. Tarayıcından aç, siparişini yolda hazırla.</p>
        <ul><li v-for="perk in perks" :key="perk"><BaseIcon name="check" :size="20" />{{ perk }}</li></ul>
        <BaseButton to="/alisveris">Mağazayı aç</BaseButton>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mobile-promo { background: #f2f2f2; overflow: hidden; }
.mobile-promo__inner { display: grid; gap: 36px; padding-block: 56px 0; }
.mobile-promo__text { display: flex; flex-direction: column; align-items: flex-start; gap: 16px; }
.mobile-promo__text li { display: flex; align-items: center; gap: 10px; padding-block: 5px; }
.mobile-promo__text li svg { color: var(--red); }
.phone { order: 1; justify-self: center; width: 280px; height: 400px; padding: 10px 10px 0; border-radius: 44px 44px 0 0; background: #17181b; box-shadow: var(--shadow); }
.phone__screen { height: 100%; padding: 16px; border-radius: 34px 34px 0 0; background: #fff; }
.phone__bar { display: flex; align-items: center; font-size: 12px; font-weight: 600; }
.phone__bar i { width: 82px; height: 22px; margin-left: 34px; border-radius: 12px; background: #17181b; }
.phone__hello { display: flex; align-items: center; gap: 8px; padding-block: 18px 14px; font-size: 12px; line-height: 1.3; }
.phone__hello svg:first-child { color: var(--red); }
.phone__hello svg:last-child { margin-left: auto; }
.phone__card { display: flex; flex-direction: column; padding: 16px; border-radius: 14px; background: linear-gradient(120deg, #d01414, var(--red)); color: #fff; font-size: 12px; }
.phone__card b { font-size: 28px; line-height: 1.3; }
.phone__tiles { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 14px; }
.phone__tiles img { padding: 6px; border-radius: 12px; background: var(--surface-2); }
@media (min-width: 768px) {
  .mobile-promo__inner { grid-template-columns: 366px 1fr; align-items: center; gap: 40px; min-height: 588px; padding-block: 0; }
  .phone { order: 0; align-self: end; height: 500px; }
}
</style>
