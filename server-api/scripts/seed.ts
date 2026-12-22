/**
 * Örnek katalog verisini üretir: npm run seed
 * Çıktı: server-api/data/*.json ve ürün görsellerinin iş listesi (tools/renders/jobs.json)
 * Rastgelelik yoktur; betik her çalıştığında aynı veriyi yazar.
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { Brand, Category, Product, ProductBadge, ProductDetail, VariantGroup } from '../../types'
import { banners, blogPosts, campaigns, events, menu, stores } from './content'

/** tools/renders/scene.js içindeki 3B model adları */
type Shape =
  | 'bag' | 'box' | 'tin' | 'capsules' | 'thermos' | 'tumbler' | 'mug' | 'dripper' | 'press' | 'moka'
  | 'carafe' | 'kettle' | 'jug' | 'scale' | 'grinder' | 'tote' | 'candle' | 'keychain' | 'sheet'
  | 'notebook' | 'giftbox' | 'bar' | 'wafer' | 'cookie'

interface RenderJob {
  path: string
  shape: Shape
  color: string
  label: string
  closeUp: boolean
}
const renderJobs: RenderJob[] = []

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
const writeJson = (name: string, value: unknown): void =>
  writeFileSync(resolve(root, 'server-api/data', `${name}.json`), `${JSON.stringify(value, null, 2)}\n`)

const slugify = (value: string): string =>
  value
    .toLocaleLowerCase('tr')
    .replace(/ı/g, 'i').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/â/g, 'a')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

const grind: VariantGroup = {
  label: 'Öğütme Tipi',
  options: [
    { id: 'cekirdek', label: 'Çekirdek', icon: 'beans' },
    { id: 'chemex', label: 'Chemex', icon: 'chemex' },
    { id: 'v60', label: 'V60', icon: 'v60' },
    { id: 'moka-pot', label: 'Moka Pot', icon: 'moka' },
    { id: 'aeropress', label: 'Aeropress', icon: 'aeropress' },
    { id: 'filtre-kahve-makinesi', label: 'Filtre Kahve Makinesi', icon: 'filter-machine' },
    { id: 'espresso', label: 'Espresso', icon: 'espresso' },
    { id: 'french-press', label: 'French Press', icon: 'french-press' },
  ],
}

const size: VariantGroup = {
  label: 'Paket',
  options: [{ id: 'tekli', label: 'Tekli' }, { id: 'ikili', label: 'İkili set' }],
}

// ------------------------------------------------------------------ Markalar
const brandSeeds: Omit<Brand, 'productCount'>[] = [
  { slug: 'lab-secki', name: 'Lab Seçki', tagline: 'Tek kökenli kahveler', color: '#ae0101', foundedYear: 2014, description: 'Küçük partiler halinde kavrulan, hasat dönemi ve çiftliği belli tek kökenli çekirdekler.' },
  { slug: 'kuzey-kavurma', name: 'Kuzey Kavurma', tagline: 'Dengeli harmanlar', color: '#1f4e6b', foundedYear: 2011, description: 'Her gün içilebilecek, süte ve filtreye aynı ölçüde uyan harmanlar ve pratik demleme ürünleri.' },
  { slug: 'moka-atolyesi', name: 'Moka Atölyesi', tagline: 'Evde demleme ekipmanı', color: '#2a2f38', foundedYear: 2008, description: 'Evde kahve demleyenler için dayanıklı, yedek parçası bulunan ekipmanlar.' },
  { slug: 'termoda', name: 'Termoda', tagline: 'Çift cidarlı çelik', color: '#0a5c4a', foundedYear: 2016, description: 'Sıcağı altı, soğuğu on iki saate kadar koruyan paslanmaz çelik termos ve bardaklar.' },
  { slug: 'yaprak-cay', name: 'Yaprak Çay', tagline: 'Karadeniz\'den demliğe', color: '#4f7d49', foundedYear: 1998, description: 'Elle toplanan siyah çaylar ve katkısız bitki harmanları.' },
  { slug: 'kakao-evi', name: 'Kakao Evi', tagline: 'El yapımı çikolata', color: '#6b3f26', foundedYear: 2012, description: 'Kahvenin yanına yakışan, küçük kazanlarda hazırlanan çikolata ve gofretler.' },
  { slug: 'porselen-34', name: 'Porselen 34', tagline: 'Günlük seramik', color: '#c4682b', foundedYear: 2005, description: 'Bulaşık makinesinde yıkanabilen, elde sırlanan kupalar.' },
  { slug: 'kese-kagidi', name: 'Kese Kâğıdı', tagline: 'Kahve severlere hediyelik', color: '#7a4fa3', foundedYear: 2019, description: 'Defter, çanta, mum ve küçük hediyeler.' },
]

// --------------------------------------------------------------- Kategoriler
type CategorySeed = Omit<Category, 'productCount' | 'image'> & { shape: Shape; color: string }
const categorySeeds: CategorySeed[] = [
  { slug: 'kahve', name: 'Kahve', parentSlug: null, description: 'Çekirdek, filtre, Türk kahvesi ve kapsül seçenekleri.', shape: 'bag', color: '#ae0101' },
  { slug: 'termos-kupa', name: 'Termos & Kupa', parentSlug: null, description: 'Yolda ve masada kahveni sıcak tutan bardaklar.', shape: 'tumbler', color: '#ae0101' },
  { slug: 'aksesuar', name: 'Aksesuar', parentSlug: null, description: 'Demleme ekipmanları, değirmenler ve hediyelikler.', shape: 'press', color: '#2a2f38' },
  { slug: 'caylar', name: 'Çaylar', parentSlug: null, description: 'Siyah çaylar ve bitki harmanları.', shape: 'tin', color: '#0a5c4a' },
  { slug: 'atistirmaliklar', name: 'Atıştırmalıklar', parentSlug: null, description: 'Kahvenin yanına çikolata, gofret ve kurabiye.', shape: 'wafer', color: '#6b3f26' },
  { slug: 'cekirdek-kahve', name: 'Çekirdek Kahve', parentSlug: 'kahve', description: 'Tek kökenli ve harman çekirdekler.', shape: 'bag', color: '#c4682b' },
  { slug: 'pratik-filtre-kahve', name: 'Pratik Filtre Kahve', parentSlug: 'kahve', description: 'Tek kullanımlık, askılı filtre kahveler.', shape: 'box', color: '#ae0101' },
  { slug: 'turk-kahvesi', name: 'Türk Kahvesi', parentSlug: 'kahve', description: 'İnce öğütülmüş, taze kavrulmuş Türk kahveleri.', shape: 'tin', color: '#ae0101' },
  { slug: 'kapsul-kahve', name: 'Kapsül Kahve', parentSlug: 'kahve', description: 'Uyumlu makineler için alüminyum kapsüller.', shape: 'capsules', color: '#2a2f38' },
  { slug: 'termos', name: 'Termos', parentSlug: 'termos-kupa', description: 'Çift cidarlı çelik termoslar.', shape: 'thermos', color: '#1f4e6b' },
  { slug: 'tumbler', name: 'Tumbler', parentSlug: 'termos-kupa', description: 'Pipetli ve kapaklı bardaklar.', shape: 'tumbler', color: '#c08497' },
  { slug: 'kupa', name: 'Kupa', parentSlug: 'termos-kupa', description: 'Seramik ve porselen kupalar.', shape: 'mug', color: '#c4682b' },
  { slug: 'demleme-ekipmanlari', name: 'Demleme Ekipmanları', parentSlug: 'aksesuar', description: 'Dripper, french press, moka pot ve daha fazlası.', shape: 'dripper', color: '#ae0101' },
  { slug: 'degirmen', name: 'Değirmen', parentSlug: 'aksesuar', description: 'Elle ve elektrikle çalışan kahve değirmenleri.', shape: 'grinder', color: '#2a2f38' },
  { slug: 'hediyelik', name: 'Hediyelik', parentSlug: 'aksesuar', description: 'Kahve sevenlere küçük hediyeler.', shape: 'giftbox', color: '#ae0101' },
  { slug: 'siyah-cay', name: 'Siyah Çay', parentSlug: 'caylar', description: 'Dökme ve demlik poşet siyah çaylar.', shape: 'tin', color: '#8a3f22' },
  { slug: 'bitki-cayi', name: 'Bitki Çayı', parentSlug: 'caylar', description: 'Kafeinsiz bitki ve meyve harmanları.', shape: 'tin', color: '#4f7d49' },
  { slug: 'cikolata', name: 'Çikolata', parentSlug: 'atistirmaliklar', description: 'El yapımı tablet çikolatalar.', shape: 'bar', color: '#4a2a1a' },
  { slug: 'gofret-kurabiye', name: 'Gofret & Kurabiye', parentSlug: 'atistirmaliklar', description: 'Çıtır eşlikçiler.', shape: 'cookie', color: '#c4682b' },
]

// ------------------------------------------------------------------- Ürünler
interface Seed {
  name: string
  category: string
  brand: string
  price: number
  oldPrice?: number
  shape: Shape
  color: string
  label?: string
  variants?: VariantGroup
  description: string
  details: ProductDetail[]
  story: string
}
const seeds: Seed[] = []
const d = (label: string, value: string): ProductDetail => ({ label, value })

const origins: [name: string, label: string, color: string, producer: string, altitude: string, process: string, notes: string, price: number][] = [
  ['Kolombiya Huila Pitalito', 'Kolombiya', '#c4682b', 'Pitalito üretici birliği', '1.700 m', 'Yıkanmış', 'karamel, kırmızı elma, kakao', 520],
  ['Etiyopya Yirgacheffe Kochere', 'Etiyopya', '#7a4fa3', 'Kochere yıkama istasyonu', '2.000 m', 'Yıkanmış', 'yasemin, bergamot, limon', 590],
  ['Kenya Nyeri Gatomboya', 'Kenya', '#0a5c4a', 'Barichu kooperatifi', '1.800 m', 'Çift yıkanmış', 'frenk üzümü, greyfurt, esmer şeker', 640],
  ['Guatemala Antigua Pastores', 'Guatemala', '#1f4e6b', 'Pastores çiftlikleri', '1.600 m', 'Yıkanmış', 'bitter çikolata, portakal, badem', 550],
  ['Brezilya Cerrado Mineiro', 'Brezilya', '#d39a1c', 'Cerrado üretici birliği', '1.100 m', 'Doğal', 'fındık, sütlü çikolata, yer fıstığı', 460],
  ['Kosta Rika Tarrazu', 'Kosta Rika', '#2f7fa8', 'Dota Vadisi', '1.750 m', 'Bal işlem', 'bal, kayısı, turunçgil', 610],
  ['Honduras Marcala', 'Honduras', '#4f7d49', 'Marcala kooperatifi', '1.500 m', 'Yıkanmış', 'karamel, vişne, ceviz', 490],
  ['Ruanda Nyamasheke', 'Ruanda', '#c14a6b', 'Kivu Gölü istasyonu', '1.850 m', 'Yıkanmış', 'kırmızı meyve, siyah çay, bal', 600],
  ['Endonezya Sumatra Mandheling', 'Sumatra', '#5a4632', 'Lintong üreticileri', '1.400 m', 'Islak soyma', 'baharat, bitter kakao, sedir', 540],
  ['Peru Cajamarca Organik', 'Peru', '#8a3f22', 'San Ignacio birliği', '1.650 m', 'Yıkanmış', 'pekmez, kırmızı üzüm, fındık', 530],
  ['Espresso Harmanı No.1', 'Espresso', '#ae0101', 'Brezilya, Kolombiya, Etiyopya', '1.100-2.000 m', 'Karışık', 'kakao, karamel, kırmızı meyve', 480],
  ['Kafeinsiz Kolombiya', 'Kafeinsiz', '#6b7280', 'Popayan üreticileri', '1.700 m', 'Şeker kamışı ile kafeinsiz', 'karamel, süt çikolatası, elma', 570],
]
origins.forEach(([name, label, color, producer, altitude, process, notes, price], i) => {
  const brand = i === 4 || i === 10 ? 'kuzey-kavurma' : 'lab-secki'
  for (const [weight, factor] of [['250 g', 1], ['1 kg', 3.4]] as const) {
    const value = Math.round((price * factor) / 10) * 10
    seeds.push({
      name: `${name} ${weight}`, category: 'cekirdek-kahve', brand, shape: 'bag', color, label, variants: grind,
      price: value, ...(i % 3 === 0 ? { oldPrice: Math.round((value * 1.25) / 10) * 10 } : {}),
      description: `Fincanda ${notes} notaları taşıyan, sipariş haftasında kavrulan çekirdek kahve.`,
      details: [d('Üretici', producer), d('Yetiştirme Rakımı', altitude), d('İşleme Yöntemi', process), d('Tadım Notları', notes), d('Kavrulma Derecesi', i % 4 === 2 ? 'Açık' : 'Orta'), d('Net Ağırlık', weight)],
      story: `${label} kahvesini ilk kez deniyorsan 1:16 oranıyla başla: 15 g kahve, 240 g su, 93 °C. Tadı ekşi gelirse öğütümü bir kademe incelt, acı gelirse kalınlaştır.`,
    })
  }
})

for (const [name, label, color] of [
  ['Kolombiya', 'Kolombiya', '#ae0101'], ['Kenya', 'Kenya', '#0a5c4a'], ['Etiyopya', 'Etiyopya', '#7a4fa3'], ['Guatemala', 'Guatemala', '#1f4e6b'],
  ['Brezilya', 'Brezilya', '#d39a1c'], ['Kafeinsiz', 'Kafeinsiz', '#6b7280'], ['Vanilya Aromalı', 'Vanilya', '#c4682b'], ['Karışık Tadım Seti', 'Tadım seti', '#2a2f38'],
] as const) {
  seeds.push({
    name: `Pratik Filtre Kahve ${name} 5'li`, category: 'pratik-filtre-kahve', brand: 'kuzey-kavurma', shape: 'box', color, label, price: name.includes('Set') ? 360 : 290, ...(name === 'Kenya' ? { oldPrice: 340 } : {}),
    description: 'Bardağın kenarına asılan, tek kullanımlık filtre kahve. Sadece sıcak su yeterli.',
    details: [d('İçerik', '5 adet askılı filtre'), d('Porsiyon', '11 g'), d('Demleme Süresi', '2-3 dakika'), d('Raf Ömrü', '12 ay')],
    story: 'Suyu üç seferde dök. İlk dökümde kahveyi yalnızca ıslat ve 30 saniye bekle; gaz çıkışı bittiğinde aroma daha dengeli olur.',
  })
}
for (const [name, label, color, price] of [
  ['Türk Kahvesi 200 g', 'Klasik', '#ae0101', 330], ['Orta Kavrulmuş Türk Kahvesi 100 g', 'Orta', '#c4682b', 180], ['Çok Kavrulmuş Türk Kahvesi 100 g', 'Çok', '#4a2a1a', 180],
  ['Damla Sakızlı Türk Kahvesi 200 g', 'Damla sakızı', '#0a5c4a', 370], ['Menengiç Kahvesi 200 g', 'Menengiç', '#4f7d49', 310],
] as const) {
  seeds.push({
    name, category: 'turk-kahvesi', brand: 'kuzey-kavurma', shape: 'tin', color, label, price,
    description: 'Cezve için pudra inceliğinde öğütülmüş, metal kutuda taze kalan kahve.',
    details: [d('Öğütüm', 'Pudra inceliği'), d('Ambalaj', 'Kilitli metal kutu'), d('Kavrulma Derecesi', label), d('Porsiyon', 'Fincan başı 7 g')],
    story: 'Soğuk suyla başla, kısık ateşte üç-dört dakikada yavaşça kabart. Köpüğü fincanlara paylaştırıp kalan kahveyi bir kez daha ısıt.',
  })
}
for (const [name, color, intensity] of [
  ['Ristretto', '#2a2f38', 11], ['Espresso', '#ae0101', 9], ['Lungo', '#1f4e6b', 6], ['Kolombiya', '#c4682b', 7], ['Etiyopya', '#7a4fa3', 5], ['Kafeinsiz', '#6b7280', 6], ['Karamel', '#d39a1c', 6], ['Fındık', '#8a5a34', 6],
] as const) {
  seeds.push({
    name: `Kapsül Kahve ${name} 10'lu`, category: 'kapsul-kahve', brand: 'kuzey-kavurma', shape: 'capsules', color, label: name, price: 210, ...(name === 'Lungo' ? { oldPrice: 260 } : {}),
    description: 'Geri dönüştürülebilir alüminyum kapsülde tek porsiyonluk kahve.',
    details: [d('İçerik', '10 kapsül'), d('Yoğunluk', `${intensity} / 13`), d('Kapsül', 'Alüminyum'), d('Uyum', 'Original tip makineler')],
    story: 'Kapsülü takmadan önce makineden bir fincan sıcak su geçir. Hem fincan ısınır hem de ilk yudum daha dolgun olur.',
  })
}

const colors = {
  Siyah: '#26262a', Beyaz: '#eceae5', Kırmızı: '#ae0101', Lacivert: '#1d2f52', 'Orman Yeşili': '#1f4a3a', Pudra: '#d9a5a5', Kum: '#d8c3a0', Antrasit: '#4a4f57', 'Gök Mavisi': '#8fb8cc', Hardal: '#d39a1c',
} as const
Object.entries(colors).forEach(([color, hex], i) => {
  const ml = i % 2 ? 500 : 400
  seeds.push({
    name: `${color} Çelik Termos ${ml} ml`, category: 'termos', brand: 'termoda', shape: 'thermos', color: hex, price: ml === 500 ? 1150 : 990, ...(i % 3 === 1 ? { oldPrice: 1450 } : {}),
    description: 'Vakumlu çift cidar sayesinde altı saat sıcak, on iki saat soğuk tutar.',
    details: [d('Hacim', `${ml} ml`), d('Malzeme', '304 paslanmaz çelik'), d('Kapak', 'Sızdırmaz, tek elle açılır'), d('Bakım', 'Elde yıkanır')],
    story: 'Kullanmadan önce termosu iki dakika sıcak suyla doldurup boşalt. Bu ön ısıtma, kahvenin sıcak kalma süresini belirgin biçimde uzatır.',
  })
  seeds.push({
    name: `${color} Pipetli Tumbler 550 ml`, category: 'tumbler', brand: 'termoda', shape: 'tumbler', color: hex, price: 1050, ...(i % 4 === 0 ? { oldPrice: 1390 } : {}),
    description: 'Soğuk kahve ve limonata için pipetli, geniş ağızlı bardak.',
    details: [d('Hacim', '550 ml'), d('Malzeme', 'Paslanmaz çelik, BPA içermeyen kapak'), d('Pipet', 'Yıkanabilir, fırçası içinde'), d('Bakım', 'Elde yıkanır')],
    story: 'Buzlu latte için bardağı yarıya kadar buzla doldur, önce sütü, en son espressoyu ekle. Katmanlar daha uzun süre ayrı kalır.',
  })
  seeds.push({
    name: `${color} Seramik Kupa ${i % 2 ? '350' : '250'} ml`, category: 'kupa', brand: 'porselen-34', shape: 'mug', color: hex, price: i % 2 ? 380 : 320, variants: size,
    description: 'Elde sırlanan, kalın cidarlı seramik kupa.',
    details: [d('Hacim', `${i % 2 ? '350' : '250'} ml`), d('Malzeme', 'Seramik'), d('Bakım', 'Bulaşık makinesinde yıkanabilir'), d('Mikrodalga', 'Uygun')],
    story: 'Sır elde uygulandığı için her kupanın tonu biraz farklıdır. Bu bir kusur değil, üretim biçiminin izidir.',
  })
})

for (const [name, shape, color, price, material, tip] of [
  ['Seramik V60 Dripper 02', 'dripper', '#ae0101', 690, 'Seramik', 'Filtreyi koyduktan sonra sıcak suyla ıslat; kâğıt tadı gider, dripper ısınır.'],
  ['Cam V60 Dripper 01', 'dripper', '#9fc3d1', 540, 'Isıya dayanıklı cam', 'Tek kişilik demlemede 15 g kahve ve 240 g su ile başla.'],
  ['French Press 600 ml', 'press', '#2a2f38', 890, 'Cam ve çelik', 'Dört dakika beklet, üstteki köpüğü kaşıkla al, sonra yavaşça bastır.'],
  ['French Press 1 L', 'press', '#ae0101', 1190, 'Cam ve çelik', 'Kalın öğütüm kullan; ince öğütüm bardağa tortu bırakır.'],
  ['Moka Pot 3 Fincan', 'moka', '#b7bac1', 760, 'Alüminyum', 'Alt hazneye sıcak su koyarsan kahve ocakta yanmaz.'],
  ['Moka Pot 6 Fincan', 'moka', '#ae0101', 1080, 'Alüminyum', 'Kahveyi bastırmadan doldur ve ses değişince ocaktan al.'],
  ['Cam Karaf Demleyici 6 Fincan', 'carafe', '#8a5a34', 1350, 'Borosilikat cam', 'Filtrenin üç katlı tarafını ağız kısmına getir; hava akışı kapanmaz.'],
  ['Kuğu Boyunlu Kettle 1 L', 'kettle', '#26262a', 1890, 'Paslanmaz çelik', 'Suyu merkezden dışa doğru, ince ve kesintisiz dök.'],
  ['Süt Potu 350 ml', 'jug', '#b7bac1', 420, 'Paslanmaz çelik', 'Sütü 65 °C\'yi geçirmeden ısıt; daha yüksek sıcaklıkta tatlılığını kaybeder.'],
  ['Zamanlayıcılı Barista Terazisi', 'scale', '#e4e6ea', 1650, 'ABS ve cam', 'Kahveyi ve suyu tartmak, tarifi ertesi gün aynen tekrarlamanı sağlar.'],
] as const) {
  seeds.push({
    name, category: 'demleme-ekipmanlari', brand: 'moka-atolyesi', shape, color, price, ...(price > 1300 ? { oldPrice: Math.round((price * 1.2) / 10) * 10 } : {}),
    description: 'Evde kafe kalitesinde demleme için günlük kullanıma uygun ekipman.',
    details: [d('Malzeme', material), d('Garanti', '2 yıl'), d('Yedek Parça', 'Mevcut')], story: tip,
  })
}
for (const [name, color, price, type] of [
  ['El Değirmeni Kompakt', '#2a2f38', 1450, 'Seramik'], ['El Değirmeni Pro Çelik', '#ae0101', 2890, 'Paslanmaz çelik'], ['Ahşap Kollu Değirmen', '#6b3f26', 1790, 'Seramik'], ['Elektrikli Konik Değirmen', '#4a4f57', 4650, 'Konik çelik'],
] as const) {
  seeds.push({
    name, category: 'degirmen', brand: 'moka-atolyesi', shape: 'grinder', color, price, ...(price > 4000 ? { oldPrice: 5400 } : {}),
    description: 'Türk kahvesinden french press\'e kadar ayarlanabilir öğütüm.',
    details: [d('Bıçak', type), d('Kapasite', '30 g'), d('Öğütüm Ayarı', 'Kademeli'), d('Garanti', '2 yıl')],
    story: 'Demlemeden hemen önce öğüt. Öğütülmüş kahve aromasının büyük bölümünü ilk yarım saatte kaybeder.',
  })
}
for (const [name, shape, color, price] of [
  ['Siyah Bez Çanta', 'tote', '#2a2f38', 290], ['Krem Bez Çanta', 'tote', '#e8dcc4', 290], ['Kahve Kokulu Mum', 'candle', '#6b3f26', 420], ['Çekirdek Anahtarlık', 'keychain', '#ae0101', 160],
  ['Çıkartma Seti', 'sheet', '#ae0101', 90], ['Demleme Defteri', 'notebook', '#0a5c4a', 240], ['Klasik Hediye Kutusu', 'giftbox', '#ae0101', 1490], ['Demleme Hediye Kutusu', 'giftbox', '#1d2f52', 2490],
] as const) {
  seeds.push({
    name, category: 'hediyelik', brand: 'kese-kagidi', shape, color, price, ...(price > 2000 ? { oldPrice: 2890 } : {}),
    description: 'Kahve seven birine küçük ama düşünülmüş bir hediye.',
    details: [d('Paketleme', 'Geri dönüştürülmüş kâğıt'), d('Hediye Notu', 'Ödeme adımında eklenebilir')],
    story: 'Hediyenin yanına en sevdiğin demleme tarifini elle yaz. Kutudan çıkan en kalıcı parça çoğu zaman o not olur.',
  })
}
for (const [name, category, label, color, price] of [
  ['Rize Siyah Çay 500 g', 'siyah-cay', 'Rize', '#8a3f22', 260], ['Earl Grey 100 g', 'siyah-cay', 'Earl grey', '#1d2f52', 230], ['Seylan Yaprak Çay 250 g', 'siyah-cay', 'Seylan', '#c4682b', 280], ['Kahvaltı Harmanı 20\'li', 'siyah-cay', 'Kahvaltı', '#ae0101', 190],
  ['Ihlamur 50 g', 'bitki-cayi', 'Ihlamur', '#7f9c3b', 170], ['Papatya 50 g', 'bitki-cayi', 'Papatya', '#d39a1c', 160], ['Kış Çayı 100 g', 'bitki-cayi', 'Kış çayı', '#a3402a', 220], ['Nane Limon 20\'li', 'bitki-cayi', 'Nane limon', '#0a7a5c', 170],
  ['Hibiskus 50 g', 'bitki-cayi', 'Hibiskus', '#b0254f', 170], ['Yasemin Yeşil Çay 100 g', 'bitki-cayi', 'Yasemin', '#4f7d49', 250],
] as const) {
  seeds.push({
    name, category, brand: 'yaprak-cay', shape: 'tin', color, label, price, ...(price === 280 ? { oldPrice: 340 } : {}),
    description: 'Katkısız, kokusunu koruyan metal kutuda.',
    details: [d('Demleme Sıcaklığı', category === 'siyah-cay' ? '95 °C' : '85 °C'), d('Demleme Süresi', category === 'siyah-cay' ? '12-15 dakika' : '5 dakika'), d('Kafein', category === 'siyah-cay' ? 'İçerir' : name.includes('Yeşil') ? 'Az' : 'İçermez')],
    story: 'Çayı kaynar suyla değil, kaynadıktan bir iki dakika sonra demle. Yapraklar yanmaz, tadı daha yumuşak olur.',
  })
}
for (const [name, category, shape, label, color, price] of [
  ['Bitter Çikolata %70', 'cikolata', 'bar', 'Bitter %70', '#3a2015', 180], ['Sütlü Çikolata', 'cikolata', 'bar', 'Sütlü', '#8a5a34', 160], ['Kahveli Bitter Çikolata', 'cikolata', 'bar', 'Kahveli', '#ae0101', 190], ['Fındıklı Sütlü Çikolata', 'cikolata', 'bar', 'Fındıklı', '#c4682b', 190], ['Portakallı Bitter Çikolata', 'cikolata', 'bar', 'Portakallı', '#d9731a', 190],
  ['Bitter Kaplı Gofret 3\'lü', 'gofret-kurabiye', 'wafer', 'Bitter gofret', '#4a2a1a', 240], ['Karamelli Waffle 3\'lü', 'gofret-kurabiye', 'wafer', 'Karamel', '#c98f2e', 220], ['Damla Çikolatalı Kurabiye 150 g', 'gofret-kurabiye', 'cookie', 'Çikolatalı', '#1f4e6b', 210], ['Yulaflı Kurabiye 150 g', 'gofret-kurabiye', 'cookie', 'Yulaflı', '#4f7d49', 200], ['Tarçınlı Kurabiye 150 g', 'gofret-kurabiye', 'cookie', 'Tarçınlı', '#a3402a', 200],
] as const) {
  seeds.push({
    name, category, brand: 'kakao-evi', shape, label, color, price, ...(price === 240 ? { oldPrice: 290 } : {}),
    description: 'Küçük kazanlarda hazırlanan, kahveye eşlik eden atıştırmalık.',
    details: [d('Alerjen', shape === 'bar' ? 'Süt ve fındık izi içerebilir' : 'Gluten, süt, yumurta'), d('Saklama', 'Serin ve kuru yerde'), d('Raf Ömrü', '6 ay')],
    story: 'Bitter çikolatayı açık kavrulmuş bir filtreyle, karamelli tatları orta kavrulmuş bir espressoyla eşleştir.',
  })
}

// Sayısal alanlar indeksten türetilir; böylece veri her çalıştırmada aynıdır.
const categoryOf = new Map(categorySeeds.map((c) => [c.slug, c]))
const brandOf = new Map(brandSeeds.map((b) => [b.slug, b]))
const products: Product[] = seeds.map((seed, i) => {
  const slug = slugify(seed.name)
  const salesCount = 40 + ((i * 367) % 960)
  const daysAgo = (i * 53) % 400
  const badges: ProductBadge[] = salesCount > 820 ? ['bestseller'] : daysAgo < 45 ? ['new'] : []
  const parent = categoryOf.get(seed.category)?.parentSlug
  const brand = brandOf.get(seed.brand)
  if (!parent || !brand) throw new Error(`Eksik kategori veya marka: ${seed.name}`)
  const images = [`/images/products/${slug}.webp`, `/images/products/${slug}-2.webp`]
  images.forEach((path, index) => renderJobs.push({ path, shape: seed.shape, color: seed.color, label: seed.label ?? '', closeUp: index === 1 }))
  return {
    id: `p${String(i + 1).padStart(3, '0')}`, slug, name: seed.name, brandSlug: brand.slug, brandName: brand.name,
    categorySlug: seed.category, parentSlug: parent, price: seed.price, oldPrice: seed.oldPrice ?? null,
    images, badges,
    stock: i % 17 === 11 ? 0 : 4 + ((i * 29) % 60), rating: Math.round((3.8 + ((i * 7) % 12) / 10) * 10) / 10,
    reviewCount: 3 + ((i * 31) % 140), salesCount, createdAt: new Date(Date.UTC(2026, 11, 15) - daysAgo * 86_400_000).toISOString(),
    variants: seed.variants ?? null, description: seed.description, details: seed.details, story: seed.story,
  }
})
if (new Set(products.map((p) => p.slug)).size !== products.length) throw new Error('Tekrarlanan ürün slug değeri var')

const categories: Category[] = categorySeeds.map(({ shape, color, ...c }) => {
  const image = `/images/categories/${c.slug}.webp`
  renderJobs.push({ path: image, shape, color, label: c.name, closeUp: false })
  return { ...c, image, productCount: products.filter((p) => p.categorySlug === c.slug || p.parentSlug === c.slug).length }
})

mkdirSync(resolve(root, 'server-api/data'), { recursive: true })
writeJson('products', products)
writeJson('categories', categories)
writeJson('brands', brandSeeds.map((b) => ({ ...b, productCount: products.filter((p) => p.brandSlug === b.slug).length })))
writeJson('banners', banners)
writeJson('campaigns', campaigns)
writeJson('blog', blogPosts)
writeJson('stores', stores)
writeJson('menu', menu)
writeJson('events', events)
writeFileSync(resolve(root, 'tools/renders/jobs.json'), `${JSON.stringify(renderJobs)}\n`)
console.log(`${products.length} ürün, ${categories.length} kategori, ${brandSeeds.length} marka, ${stores.length} mağaza yazıldı.`)
