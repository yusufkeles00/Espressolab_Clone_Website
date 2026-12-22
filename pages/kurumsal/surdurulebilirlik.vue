<script setup lang="ts">
const goals = [
  { id: 'cekirdeklerimiz', image: 'beans', title: 'Çekirdeklerimiz', text: 'Kökeni bilinen çekirdekleri tercih ediyoruz. Hangi bölgeden, hangi hasattan geldiğini kayıt altına alıyor ve paketin üstünde paylaşıyoruz. İzlenebilir çekirdek, hem kaliteyi hem de emeğin karşılığını görünür kılar.' },
  { id: 'ureticilerimiz', image: 'hands', title: 'Üreticilerimiz', text: 'Üreticiyle uzun soluklu çalışmak, tek seferlik en ucuz alımdan daha değerlidir. Düzenli alım sözü, çiftçinin bir sonraki hasat için yatırım yapabilmesini sağlar.' },
  { id: 'cevre', image: 'cherries', title: 'Çevre', text: 'Kahve, iklime en duyarlı ürünlerden biri. Mağaza siparişlerini birleştirerek yola çıkan araç sayısını azaltıyor, ekipmanlarımızı boşta enerji harcamayacak şekilde ayarlıyoruz.' },
  { id: 'toplum', image: 'cheers', title: 'Toplum', text: 'Mağazalarımız mahallenin bir parçası. Atölyelerimizi öğrencilere açık tutuyor, tadım günlerinde yerel üreticilere masa ayırıyoruz.' },
  { id: 'geri-donusum', image: 'grinder', title: 'Geri Dönüşüm', text: 'Termosunla gelirsen tek kullanımlık bardak atığını birlikte azaltırız. Kullanılmış telveyi de bahçesinde gübre olarak kullanmak isteyen herkesle paylaşıyoruz.' },
]
usePageSeo(() => ({ title: 'Sürdürülebilirlik', description: 'Daha az atık ve izlenebilir çekirdek için uyguladığımız adımlar.', image: '/images/photos/cherries.jpg' }))
</script>

<template>
  <div class="container page">
    <BreadcrumbNav :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Sürdürülebilirlik' }]" />
    <div class="prose"><h1>SÜRDÜRÜLEBİLİRLİK</h1><p>Büyük sözler yerine her mağazada uygulanabilen küçük adımları seçtik. Çekirdeği kimden aldığımızdan telvenin nereye gittiğine kadar beş başlıkta neler yaptığımızı anlatıyoruz.</p><p>Bir başlığa tıklayarak doğrudan o bölüme geçebilirsin.</p></div>
    <nav class="goals" aria-label="Sayfa bölümleri"><a v-for="goal in goals" :key="goal.id" :href="`#${goal.id}`">{{ goal.title }} <span aria-hidden="true">↓</span></a></nav>
    <div class="blocks"><PromoSplit v-for="(goal, index) in goals" :id="goal.id" :key="goal.id" :image="`/images/photos/${goal.image}.jpg`" :title="goal.title" :text="goal.text" :image-first="index % 2 === 1" /></div>
  </div>
</template>

<style scoped>
.goals { display: flex; flex-wrap: wrap; gap: 12px; }
.goals a { padding: 8px 20px; border: 1px solid var(--red); border-radius: 30px; color: var(--red); font-size: 14px; font-weight: 600; }
.goals a:hover { background: var(--red); color: #fff; }
.blocks > * { scroll-margin-top: 160px; }
</style>
