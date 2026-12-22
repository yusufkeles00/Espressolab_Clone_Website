<script setup lang="ts">
const points = ref('320')
const total = computed(() => Number(points.value))
const activeTier = computed(() => clubTiers.findLast((tier) => total.value >= tier.points))
const nextTier = computed(() => clubTiers.find((tier) => tier.points > total.value))
usePageSeo(() => ({ title: 'Dem Kulüp', description: 'Puan biriktir, seviye atla, ikramları topla.', image: '/images/photos/cheers.jpg' }))
</script>

<template>
  <div class="container page club">
    <BaseImage src="/images/photos/cheers.jpg" alt="" fit="cover" ratio="1216 / 502" eager class="club__hero" />
    <BaseHeading :level="1" tone="ink">Dem Kulüp nedir?</BaseHeading>
    <p class="club__intro">Her fincan seni bir sonraki ikrama yaklaştırır. Alışverişlerinde puan biriktir, seviyen yükseldikçe daha fazla ayrıcalık aç. Üyelik ücretsizdir ve ilk alışverişinle başlar.</p>
    <div class="club__slider">
      <label for="club-points">Puanını seç, seviyeni gör: <b>{{ total }} puan</b></label>
      <input id="club-points" v-model="points" type="range" min="0" max="2000" step="10">
      <p aria-live="polite">Seviyen <b>{{ activeTier?.name }}</b>. {{ nextTier ? `${nextTier.name} için ${nextTier.points - total} puan kaldı.` : 'En üst seviyedesin.' }}</p>
    </div>
    <ul class="club__tiers">
      <li v-for="tier in clubTiers" :key="tier.id" :style="{ background: tier.tone }" :class="{ 'is-active': tier.id === activeTier?.id }">
        <BaseIcon name="bean" :size="44" />
        <h2>{{ tier.name }}</h2>
        <p>{{ tier.points ? `${tier.points} puan ve üzeri` : 'Üyelikle başlar' }}</p>
        <ul><li v-for="benefit in tier.benefits" :key="benefit"><BaseIcon name="check" :size="18" />{{ benefit }}</li></ul>
      </li>
    </ul>
    <BaseHeading tone="ink">Seviye Karşılaştırması</BaseHeading>
    <div class="club__table">
      <table>
        <thead><tr><th scope="col">Ayrıcalık</th><th v-for="tier in clubTiers" :key="tier.id" scope="col">{{ tier.name }}</th></tr></thead>
        <tbody><tr v-for="row in clubComparison" :key="row.label"><th scope="row">{{ row.label }}</th><td v-for="(value, index) in row.values" :key="index">{{ value }}</td></tr></tbody>
      </table>
    </div>
    <BaseHeading tone="ink">Sıkça Sorulan Sorular</BaseHeading>
    <div class="club__faq"><AccordionItem v-for="item in clubFaq" :key="item.question" :question="item.question"><p>{{ item.answer }}</p></AccordionItem></div>
  </div>
</template>

<style scoped>
.club { align-items: stretch; text-align: center; }
.club__hero { border-radius: 16px; }
.club > :deep(.heading) { margin-top: 24px; }
.club__intro { max-width: 960px; margin-inline: auto; font-size: 18px; line-height: 1.6; }
.club__slider { display: flex; flex-direction: column; gap: 10px; width: min(620px, 100%); margin: 12px auto; }
.club__slider input { width: 100%; accent-color: var(--red); }
.club__tiers { display: grid; gap: 24px; }
.club__tiers > li { display: flex; flex-direction: column; align-items: center; padding: 40px 28px; border-radius: 16px; color: #fff; outline: 3px solid transparent; outline-offset: 4px; transition: outline-color 0.2s; }
.club__tiers > .is-active { outline-color: var(--red); }
.club__tiers h2 { margin-top: 20px; font-family: var(--font-display); font-size: 38px; font-weight: 400; line-height: 1.1; text-transform: uppercase; }
.club__tiers ul { width: 100%; margin-top: 28px; padding-top: 20px; border-top: 1px solid rgb(255 255 255 / 35%); text-align: left; }
.club__tiers ul li { display: flex; gap: 8px; padding-block: 8px; }
.club__tiers ul svg { flex: none; margin-top: 3px; }
.club__table { overflow-x: auto; }
table { width: 100%; min-width: 560px; border-collapse: collapse; }
th, td { padding: 16px 12px; border-bottom: 1px solid var(--line); font-weight: 400; }
thead th { font-weight: 600; }
tr > th:first-child { text-align: left; }
.club__faq { text-align: left; }
@media (min-width: 768px) { .club__tiers { grid-template-columns: repeat(3, 1fr); } .club__tiers > li { min-height: 513px; } .club__intro { font-size: 20px; } }
</style>
