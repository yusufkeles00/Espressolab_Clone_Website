<script setup lang="ts">
const intro = [
  'İyi kahvenin gizli bir formülü yok: iyi çekirdek, doğru kavurma ve özenli demleme. Biz üçünün de nasıl yapıldığını saklamak yerine anlatmayı seviyoruz.',
  'Kahve, birbirini hiç tanımayan yüzlerce insanın emeğiyle fincana ulaşır. Meyveyi elle toplayan çiftçiden suyun sıcaklığını ayarlayan baristaya kadar herkes tadın bir parçasını ekler. Zincirin tek halkası özensiz olduğunda sonuç bütün fincana yansır.',
  'Bu sayfada kahvenin yolculuğunu beş durakta anlatıyoruz. Okuduktan sonra bir sonraki fincanında bu durakların izini aramanı dileriz.',
]
const steps = [
  { image: 'harvest', tone: 'gray', title: 'Tarla', text: 'Kahve bir meyvenin çekirdeğidir. Yüksek rakımda yavaş olgunlaşan meyveler daha yoğun tat biriktirir; bu yüzden paketlerin üstüne rakımı da yazıyoruz. Hasat zamanı yalnızca kırmızıya dönen meyveler elle toplanır.' },
  { image: 'drying', tone: 'gray', title: 'İşleme', text: 'Toplanan meyve ya yıkanır ya da güneşte bütün olarak kurutulur. Yıkanmış kahveler daha temiz ve canlı, doğal işlenenler daha tatlı ve meyvemsi olur. Aynı tarladan çıkan iki kahve arasındaki fark çoğu zaman burada başlar.' },
  { image: 'roaster', tone: 'brown', title: 'Kavurma', text: 'Her çekirdek için ayrı bir kavurma eğrisi kullanıyoruz. Amaç çekirdeğin kendi tadını örtmek değil, görünür kılmak. Kavrulan her parti ertesi gün tadılır; not alınmadan paketlenmez.' },
  { image: 'pour', tone: 'brick', title: 'Demleme', text: 'Baristalarımız tarifi göz kararıyla değil tartıyla uygular. Böylece pazartesi sabahı içtiğin kahve cuma akşamı da aynı tadı verir. Tarifleri merak edersen sorman yeterli, seve seve paylaşırız.' },
  { image: 'cheers', tone: 'gray', title: 'Paylaşma', text: 'Son durak masa. İyi kahve tek başına da güzeldir ama en çok sohbetin yanına yakışır. Mağazalarımızı bu yüzden uzun oturmaya uygun tasarladık.' },
] as const
usePageSeo(() => ({ title: 'Kahve ve Biz', description: 'Çekirdeğin tarladan fincana yolculuğu ve hikâyemiz.', image: '/images/photos/harvest.jpg' }))
</script>

<template>
  <div class="container page">
    <BreadcrumbNav :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Kahve ve Biz' }]" />
    <div class="prose"><h1>KAHVE VE BİZ</h1><p v-for="paragraph in intro" :key="paragraph">{{ paragraph }}</p></div>
    <div class="blocks"><PromoSplit v-for="(step, index) in steps" :key="step.title" :image="`/images/photos/${step.image}.jpg`" :title="step.title" :text="step.text" :tone="step.tone" :image-first="index % 2 === 1" /></div>
  </div>
</template>
