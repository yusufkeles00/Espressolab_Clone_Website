import type { FaqItem } from '~/types'

export interface ClubTier {
  id: string
  name: string
  points: number
  tone: string
  benefits: string[]
}

export const clubTiers: ClubTier[] = [
  { id: 'cekirdek', name: 'Çekirdek', points: 0, tone: 'linear-gradient(150deg, #c81e1e, #7d0b0b)', benefits: ['Her 10 TL için 1 puan', 'On kahvede bir ikram', 'Doğum gününde tatlı'] },
  { id: 'fincan', name: 'Fincan', points: 500, tone: 'linear-gradient(150deg, #a3a8b0, #565c66)', benefits: ['Her 10 TL için 1,5 puan', 'Ücretsiz büyük boy geçişi', 'Atölyelerde öncelikli kayıt'] },
  { id: 'demlik', name: 'Demlik', points: 1500, tone: 'linear-gradient(150deg, #c9a24a, #7c5d18)', benefits: ['Her 10 TL için 2 puan', 'Ayda bir ücretsiz filtre kahve', 'Yeni hasatları ilk sen dene'] },
]

/** Karşılaştırma tablosu: değerler Çekirdek, Fincan, Demlik sırasındadır. */
export const clubComparison: { label: string; values: [string, string, string] }[] = [
  { label: '10 TL harcamada kazanılan puan', values: ['1', '1,5', '2'] },
  { label: 'On kahvede bir ikram', values: ['Var', 'Var', 'Var'] },
  { label: 'Doğum günü ikramı', values: ['Tatlı', 'Tatlı', 'Tatlı ve kahve'] },
  { label: 'Ücretsiz boy büyütme', values: ['-', 'Var', 'Var'] },
  { label: 'Atölyede öncelik', values: ['-', 'Var', 'Var'] },
  { label: 'Aylık ücretsiz filtre kahve', values: ['-', '-', 'Var'] },
]

export const clubFaq: Omit<FaqItem, 'category'>[] = [
  { question: 'Dem Kulüp nedir?', answer: 'Mağazalarda ve online alışverişte puan biriktirdiğin sadakat programıdır. Bu sayfa ders projesi için hazırlanmış bir örnektir; gerçek puan verilmez.' },
  { question: 'Nasıl üye olurum?', answer: 'Üyelik ücretsizdir. Siteye üye olduğunda Çekirdek seviyesinden başlarsın.' },
  { question: 'Seviyem ne zaman yükselir?', answer: 'Son on iki ayda topladığın puan bir sonraki seviyenin sınırına ulaştığı anda yükselir.' },
  { question: 'Puanlarımın süresi var mı?', answer: 'Kullanılmayan puanlar kazanıldığı tarihten bir yıl sonra silinir.' },
]
