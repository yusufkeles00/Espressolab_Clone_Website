import type { Banner, BlogPost, Campaign, CoffeeEvent, MenuGroup, MenuItem, Store, StoreHours } from '../../types'

/** Fotoğraflar data/photos.json listesinden indirilir (npm run photos). */
const photo = (name: string): string => `/images/photos/${name}.jpg`

export const banners: Banner[] = [
  { id: 'b1', placement: 'shop', eyebrow: 'Kış mağazası açıldı', title: '%20 indirim fırsatı seni bekliyor', note: 'Örnek kampanya, demo sepetinde geçerlidir.', couponCode: 'DEMO20', image: photo('machine'), background: '#0d1111', accent: '#f0c98a', to: '/kurumsal/kampanyalar/kis-indirimi' },
  { id: 'b2', placement: 'shop', eyebrow: 'Hediye kutuları', title: 'Kahve seven birine hazır hediye', note: 'Kutular sipariş günü paketlenir.', couponCode: null, image: photo('gift'), background: '#4a0a0f', accent: '#ffffff', to: '/alisveris/hediyelik-c' },
  { id: 'b3', placement: 'shop', eyebrow: 'Evde demleme', title: 'İlk ekipmanını seç', note: 'Dripper, kettle ve terazi bir arada.', couponCode: null, image: photo('grinder'), background: '#f3f1ee', accent: '#2a2f38', to: '/alisveris/demleme-ekipmanlari-c' },
  { id: 'b4', placement: 'shop', eyebrow: 'Çaylar', title: 'Kışa yakışan bitki harmanları', note: 'Kafeinsiz seçenekler dahil.', couponCode: null, image: photo('teapot'), background: '#1f2a22', accent: '#ffffff', to: '/alisveris/caylar-c' },
  { id: 'b5', placement: 'home', eyebrow: '', title: 'Kışın renkleri şimdi bardağında', note: '', couponCode: null, image: photo('winter'), background: '#1b1413', accent: '#ffffff', to: '/kurumsal/menu' },
  { id: 'b6', placement: 'home', eyebrow: '', title: 'Topraktan fincana, adım adım', note: '', couponCode: null, image: photo('harvest'), background: '#16301a', accent: '#ffffff', to: '/kurumsal/kahve-ve-biz' },
  { id: 'b7', placement: 'home', eyebrow: '', title: 'Demlemeyi birlikte öğrenelim', note: '', couponCode: null, image: photo('barista'), background: '#231d1a', accent: '#ffffff', to: '/kurumsal/etkinlikler' },
]

export const campaigns: Campaign[] = [
  { slug: 'kis-indirimi', title: 'Online mağazada %20 indirim', summary: 'Sepette DEMO20 kodunu kullan, seçili kahvelerde %20 indirim kazan.', body: ['Kod, sepet sayfasındaki indirim alanına yazıldığında ara toplam üzerinden uygulanır.', 'Başka bir kodla birleştirilemez. Bu kampanya proje demosu için hazırlanmış örnektir.'], image: photo('machine'), startsAt: '2026-12-15', endsAt: '2027-01-15', couponCode: 'DEMO20' },
  { slug: 'hediye-kutusu', title: 'Hediye kutularında ücretsiz paketleme', summary: 'Tüm hediye kutuları geri dönüştürülmüş kâğıtla paketlenir.', body: ['Kutunun içine kısa bir not ekleyebilirsin.', 'Paketleme siparişin hazırlandığı gün yapılır.'], image: photo('gift'), startsAt: '2026-12-01', endsAt: '2026-12-31', couponCode: null },
  { slug: 'demlemeye-basla', title: 'Demlemeye başlama seti', summary: 'İlk siparişinde ekipmanlarda geçerli DEMO10 kodu.', body: ['Dripper, kettle ve teraziden oluşan başlangıç setini kendin kur.', 'DEMO10 kodu sepette %10 indirim uygular.'], image: photo('grinder'), startsAt: '2026-11-20', endsAt: '2027-02-28', couponCode: 'DEMO10' },
  { slug: 'cay-saati', title: 'Çay saati seçkisi', summary: 'Siyah çay ve bitki harmanlarını tek sayfada topladık.', body: ['Kış için sıcak içecek arayanlara, kafeinsiz seçenekleri de içeren bir seçki.'], image: photo('teaglass'), startsAt: '2026-12-01', endsAt: '2027-03-01', couponCode: null },
  { slug: 'kendi-bardagini-getir', title: 'Kendi bardağını getir', summary: 'Mağazaya termosunla gel, daha az atık çıkaralım.', body: ['Termos ve tumbler seçkimizden bir bardak seç, her gün yeniden kullan.'], image: photo('cheers'), startsAt: '2026-10-01', endsAt: '2027-06-30', couponCode: null },
]

export const blogPosts: BlogPost[] = [
  { slug: 'evde-filtre-kahve', title: 'Evde filtre kahve için beş küçük ayar', excerpt: 'Oran, su, öğütüm, sıcaklık ve zaman: her seferinde yalnızca birini değiştir.', sections: [{ heading: null, paragraphs: ['İyi bir filtre kahvenin sırrı pahalı ekipman değil, tekrarlanabilir bir tarif. 15 gram kahve ve 240 gram suyla başla, süreyi üç dakikaya yaklaştır.'] }, { heading: 'Tadı nasıl okursun?', paragraphs: ['Kahve ekşiyse öğütümü incelt, acıysa kalınlaştır. Aynı anda iki şeyi değiştirirsen hangisinin işe yaradığını bilemezsin.'] }, { heading: 'Suyu küçümseme', paragraphs: ['Su, fincanın büyük kısmını oluşturur. Kireçli su tatları bastırır; filtrelenmiş su çoğu evde en ucuz iyileştirmedir.'] }, { heading: 'Sıcaklık ve zaman', paragraphs: ['Kaynayan suyu yarım dakika beklet; açık kavrulmuş çekirdekte biraz daha sıcak, koyu kavrulmuşta biraz daha ılık su iyi sonuç verir.', 'İlk dökümde kahveyi yalnızca ıslat ve kabarmasını izle. Taze kahve belirgin biçimde kabarır; bu kısa bekleyiş suyun her yere eşit ulaşmasını sağlar.'] }, { heading: 'Not tut', paragraphs: ['Gram, süre ve tadı bir satıra yaz. Bir hafta sonra elinde kendi damak zevkine göre yazılmış bir tarif olur.'] }], image: photo('pour'), publishedAt: '2026-12-12', readingMinutes: 4, tag: 'Demleme' },
  { slug: 'latte-art-ilk-adim', title: 'Latte art için ilk adım: süt', excerpt: 'Desenden önce doku gelir. Parlak, ıslak boya kıvamında süt hedefle.', sections: [{ heading: null, paragraphs: ['Buhar çubuğunu süt yüzeyinin hemen altında tut ve ilk birkaç saniye hafif bir cızırtı duy. Sonra çubuğu biraz daldır ve sütü girdap yaparak ısıt.'] }, { heading: 'Ne zaman durmalı?', paragraphs: ['Pota dokunamayacak kadar ısındığında dur. Büyük kabarcık kaldıysa potu tezgâha hafifçe vur ve çevir.'] }, { heading: 'İlk desen: kalp', paragraphs: ['Fincanı hafifçe eğ, sütü yüksekten ince bir çizgi halinde dök. Fincan yarıya gelince potu yüzeye yaklaştır; beyaz leke büyümeye başladığında bekle ve son anda çizgiyi ortadan geç.', 'İlk denemelerde şekil çıkmaması normaldir. Desen, köpüğün kıvamı doğru olduğunda neredeyse kendiliğinden oluşur.'] }], image: photo('latteart'), publishedAt: '2026-12-04', readingMinutes: 3, tag: 'Barista' },
  { slug: 'kavurma-dereceleri', title: 'Açık, orta, koyu: kavurma tadı nasıl değiştirir?', excerpt: 'Aynı çekirdek, üç ayrı fincan. Farkı fırındaki birkaç dakika yaratır.', sections: [{ heading: null, paragraphs: ['Açık kavurma çekirdeğin geldiği yeri öne çıkarır: çiçek, meyve, canlı asidite.'] }, { heading: 'Orta ve koyu', paragraphs: ['Orta kavurmada karamel ve kakao belirir, asidite yumuşar. Koyu kavurmada ise kavurmanın kendi tadı baskındır.'] }, { heading: 'Hangisini seçmeliyim?', paragraphs: ['Filtre demliyorsan açık veya orta kavurmayla başla. Sütlü içecekler ve moka pot için orta-koyu çekirdekler daha iyi sonuç verir.', 'Kararsızsan aynı çekirdeğin iki farklı kavurmasını yan yana demle. Aradaki farkı okumaktan çok tatmak öğretir.'] }], image: photo('roaster'), publishedAt: '2026-11-26', readingMinutes: 5, tag: 'Kavurma' },
  { slug: 'kahve-kirazindan-cekirdege', title: 'Kahve kirazından çekirdeğe', excerpt: 'Yıkanmış, doğal ve bal işlem arasındaki farkı tarladan anlatıyoruz.', sections: [{ heading: null, paragraphs: ['Kahve bir meyvenin çekirdeğidir. Meyvenin ne zaman ve nasıl ayrıldığı, fincandaki tadı doğrudan etkiler.'] }, { heading: 'Üç işlem, üç karakter', paragraphs: ['Yıkanmış kahveler temiz ve parlak, doğal işlenenler daha meyvemsi ve dolgundur. Bal işlem ikisinin arasındadır.'] }, { heading: 'Kurutma sabır ister', paragraphs: ['Meyveler ince bir tabaka halinde serilir ve düzenli aralıklarla çevrilir. Acele edilirse çekirdeğin dışı kurur, içi nemli kalır; bu da rafta beklerken tadın bozulmasına yol açar.', 'Kuruyan çekirdek kabuğundan ayrılır, elenir ve elle seçilir. Ancak bundan sonra çuvala girip yola çıkar.'] }], image: photo('cherries'), publishedAt: '2026-11-15', readingMinutes: 6, tag: 'Köken' },
  { slug: 'kahve-nasil-saklanir', title: 'Kahveyi taze tutmanın en basit yolu', excerpt: 'Işık, hava, nem ve ısıdan uzak tut. Buzdolabı iyi bir fikir değil.', sections: [{ heading: null, paragraphs: ['Çekirdeği kendi paketinde, ağzı kapalı ve dolapta sakla. Buzdolabı koku ve nem bulaştırır.'] }, { heading: 'En iyi dönem', paragraphs: ['Kavrulduktan sonraki bir ile dört hafta arası çoğu filtre kahve için en iyi dönemdir.'] }, { heading: 'Büyük paket mi, küçük paket mi?', paragraphs: ['Günde bir fincan içiyorsan 250 gramlık paket iki haftayı rahat geçirir. Evde birkaç kişi içiyorsa 1 kiloluk paket hem ekonomik olur hem de tazeliğini yitirmeden biter.', 'Öğütülmüş kahve çok daha hızlı bayatlar. Değirmenin varsa çekirdek al ve yalnızca içeceğin kadarını öğüt.'] }], image: photo('hands'), publishedAt: '2026-11-02', readingMinutes: 3, tag: 'Demleme' },
  { slug: 'mahalle-kafesi', title: 'Bir mahalle kafesi nasıl tasarlanır?', excerpt: 'Uzun masa mı, köşe koltuk mu? Oturma düzeni sohbeti belirler.', sections: [{ heading: null, paragraphs: ['Yeni bir mağazada ilk çizilen şey tezgâhın yeridir. Barista ile misafirin göz göze gelmesi, sırayı da sohbeti de kolaylaştırır.'] }, { heading: 'Işığın payı', paragraphs: ['Işığı masaların hizasına indirmek, büyük bir mekânı bile samimi gösterir.'] }, { heading: 'Sesin tasarımı', paragraphs: ['Sert yüzeyler sesi büyütür. Ahşap, kumaş ve bitkiler hem göze hem kulağa iyi gelir; yan masanın sohbetini duymadan oturabilmek uzun kalmanın ön koşuludur.'] }, { heading: 'Her saate bir köşe', paragraphs: ['Sabah hızlı kahve alanla akşam ders çalışan aynı mekânı kullanır. Yüksek tezgâh, uzun masa ve koltuk köşesi bu yüzden birlikte düşünülür.'] }], image: photo('shop4'), publishedAt: '2026-10-21', readingMinutes: 4, tag: 'Mekân' },
  { slug: 'kis-caylari', title: 'Kış akşamları için üç bitki çayı', excerpt: 'Ihlamur, papatya ve kış harmanını doğru sürede demlemek yeterli.', sections: [{ heading: null, paragraphs: ['Bitki çayları kaynar suya değil, bir iki dakika dinlenmiş suya konur. Beş dakika çoğu harman için yeterlidir.'] }, { heading: 'Balı ne zaman eklemeli?', paragraphs: ['Tatlandırmak istersen balı çay ılıyınca ekle.'] }, { heading: 'Üç küçük tarif', paragraphs: ['Ihlamur: bir tutam ıhlamur, bir dilim limon ve iki karanfil.', 'Papatya: bir tatlı kaşığı papatya ve ince bir dilim taze zencefil.', 'Kış harmanı: elma kurusu, tarçın çubuğu ve hibiskus. Soğuk da içilir.'] }], image: photo('teapot'), publishedAt: '2026-10-08', readingMinutes: 2, tag: 'Çay' },
]

const week = (opens: string, closes: string, weekendCloses = closes): StoreHours[] =>
  Array.from({ length: 7 }, (_, day) => ({ opens, closes: day === 4 || day === 5 ? weekendCloses : closes }))
const pick = ['Gel al', 'Kurye ile teslimat']

const store = (slug: string, name: string, city: string, district: string, lat: number, lng: number, hours: StoreHours[], features: string[] = [], country = 'Türkiye'): Store => ({
  slug, name, country, city, district, address: `Örnek Mah. Demo Cad. No: ${slug.length}, ${district} / ${city}`, hours, lat, lng, features: [...features, 'Wi-Fi'], delivery: features.includes('Manzara') ? ['Gel al'] : pick,
})
export const stores: Store[] = [
  store('kavurma-evi-merter', 'Kavurma Evi Merter', 'İstanbul', 'Güngören', 41.0105, 28.8986, week('07:00', '01:00', '02:00'), ['Kavurma', 'Atölye', 'Açık Otopark']),
  store('kadikoy-rihtim', 'Kadıköy Rıhtım', 'İstanbul', 'Kadıköy', 40.9923, 29.0232, week('07:30', '23:00', '00:00'), ['Bahçe']),
  store('besiktas-carsi', 'Beşiktaş Çarşı', 'İstanbul', 'Beşiktaş', 41.0429, 29.0053, week('07:30', '23:00', '00:00')),
  store('uskudar-sahil', 'Üsküdar Sahil', 'İstanbul', 'Üsküdar', 41.0266, 29.0128, week('08:00', '23:00'), ['Manzara']),
  store('avcilar-kampus', 'Avcılar Kampüs', 'İstanbul', 'Avcılar', 40.9893, 28.7228, week('07:30', '21:45'), ['Çalışma alanı']),
  store('kizilay', 'Kızılay', 'Ankara', 'Çankaya', 39.9208, 32.8541, week('07:30', '22:30'), ['Çalışma alanı']),
  store('yedinci-cadde', '7. Cadde', 'Ankara', 'Çankaya', 39.9231, 32.8216, week('08:00', '23:00', '00:00'), ['Bahçe']),
  store('alsancak', 'Alsancak', 'İzmir', 'Konak', 38.4382, 27.1418, week('07:30', '23:00', '01:00'), ['Bahçe']),
  store('karsiyaka-carsi', 'Karşıyaka Çarşı', 'İzmir', 'Karşıyaka', 38.4562, 27.1106, week('08:00', '22:30')),
  store('nilufer', 'Nilüfer', 'Bursa', 'Nilüfer', 40.2138, 28.9831, week('08:00', '23:00'), ['Açık Otopark']),
  store('lara', 'Lara', 'Antalya', 'Muratpaşa', 36.8551, 30.7446, week('08:00', '00:00'), ['Bahçe', 'Açık Otopark']),
  store('adalar', 'Adalar', 'Eskişehir', 'Odunpazarı', 39.7711, 30.5203, week('07:30', '23:00'), ['Çalışma alanı']),
  store('zafer', 'Zafer', 'Konya', 'Selçuklu', 37.8787, 32.4913, week('08:00', '22:30')),
  store('ziyapasa', 'Ziyapaşa', 'Adana', 'Seyhan', 37.0017, 35.3213, week('08:00', '23:00')),
  store('trabzon-meydan', 'Trabzon Meydan', 'Trabzon', 'Ortahisar', 41.005, 39.7269, week('08:00', '22:30'), ['Manzara']),
  store('ibrahimli', 'İbrahimli', 'Gaziantep', 'Şehitkamil', 37.0782, 37.3551, week('08:00', '23:00'), ['Açık Otopark']),
  store('atakum-sahil', 'Atakum Sahil', 'Samsun', 'Atakum', 41.3305, 36.2744, week('08:00', '23:00'), ['Manzara']),
  store('diclekent', 'Diclekent', 'Diyarbakır', 'Kayapınar', 37.9361, 40.1816, week('08:00', '22:30')),
  store('kayseri-melikgazi', 'Melikgazi', 'Kayseri', 'Melikgazi', 38.7205, 35.4826, week('08:00', '22:30'), ['Açık Otopark']),
  store('canakkale-yali', 'Yalı', 'Çanakkale', 'Merkez', 40.1503, 26.4025, week('08:00', '23:00'), ['Manzara']),
  store('girne-liman', 'Girne Liman', 'Girne', 'Merkez', 35.3417, 33.3192, week('08:00', '00:00'), ['Manzara'], 'Kıbrıs'),
  store('berlin-kreuzberg', 'Berlin Kreuzberg', 'Berlin', 'Kreuzberg', 52.4986, 13.4034, week('08:00', '20:00'), ['Çalışma alanı'], 'Almanya'),
  store('doha-katara', 'Doha Katara', 'Doha', 'Katara', 25.3596, 51.5262, week('08:00', '23:00'), [], 'Katar'),
  store('kahire-zamalek', 'Kahire Zamalek', 'Kahire', 'Zamalek', 30.0626, 31.2197, week('08:00', '23:00'), [], 'Mısır'),
]

const item = (group: MenuGroup, id: string, name: string, description: string, allergens: string[] = [], traces: string[] = []): MenuItem => ({ id, group, name, description, allergens, traces, image: photo(`menu-${id}`) })
const bakery = ['Gluten', 'Süt', 'Yumurta']
const nutTraces = ['Sert kabuklu', 'Yer fıstığı']
export const menu: MenuItem[] = [
  item('sicak', 'turk-kahvesi', 'Türk Kahvesi', 'Cezvede, bol köpüklü.'),
  item('sicak', 'espresso', 'Espresso', 'Tek shot, yoğun gövde.'),
  item('sicak', 'filtre-kahve', 'Filtre Kahve', 'Günün çekirdeğiyle demlenir.'),
  item('sicak', 'americano', 'Americano', 'Espresso ve sıcak su.'),
  item('sicak', 'caffe-latte', 'Caffe Latte', 'Espresso ve kadife süt.', ['Süt']),
  item('sicak', 'cappuccino', 'Cappuccino', 'Bol köpüklü klasik.', ['Süt']),
  item('sicak', 'flat-white', 'Flat White', 'Çift shot, ince köpük.', ['Süt']),
  item('sicak', 'sicak-cikolata', 'Sıcak Çikolata', 'Bitter çikolata ve süt.', ['Süt', 'Soya'], ['Sert kabuklu']),
  item('soguk', 'cold-brew', 'Cold Brew', 'On altı saat soğuk demleme.'),
  item('soguk', 'iced-latte', 'Iced Latte', 'Buz, süt ve espresso.', ['Süt']),
  item('soguk', 'iced-americano', 'Iced Americano', 'Buz üzerine çift shot.'),
  item('soguk', 'limonata', 'Limonata', 'Taze sıkılmış limon.'),
  item('soguk', 'naneli-limonata', 'Naneli Limonata', 'Limon ve taze nane.'),
  item('soguk', 'meyveli-buzlu-cay', 'Meyveli Buzlu Çay', 'Kırmızı meyve ve limon.'),
  item('tuzlu', 'tereyagli-kruvasan', 'Tereyağlı Kruvasan', 'Kat kat, günlük pişer.', bakery),
  item('tuzlu', 'kruvasan-tabagi', 'Kruvasan Tabağı', 'Paylaşmalık karışık tabak.', bakery),
  item('tuzlu', 'hindi-fume-sandvic', 'Hindi Füme Sandviç', 'Ekşi mayalı ekmek.', ['Gluten', 'Süt'], ['Susam', 'Hardal']),
  item('tuzlu', 'akdeniz-sandvic', 'Akdeniz Sandviç', 'Domates, peynir, roka.', ['Gluten', 'Süt'], ['Susam', 'Hardal']),
  item('tuzlu', 'sebzeli-sandvic', 'Sebzeli Sandviç', 'Izgara sebzeler.', ['Gluten'], ['Susam', 'Hardal']),
  item('tuzlu', 'karisik-tost', 'Karışık Tost', 'Tam buğday ekmeğinde.', ['Gluten', 'Süt'], ['Susam', 'Hardal']),
  item('tatli', 'cikolatali-pasta', 'Çikolatalı Pasta', 'Orman meyveleriyle.', bakery, nutTraces),
  item('tatli', 'kahveli-pasta', 'Kahveli Pasta', 'Kahveli krema katmanları.', bakery, nutTraces),
  item('tatli', 'kremali-kakaolu-kek', 'Kremalı Kakaolu Kek', 'Peynir kremasıyla.', bakery, nutTraces),
  item('tatli', 'brownie', 'Brownie', 'Yoğun bitter çikolata.', bakery, nutTraces),
  item('tatli', 'kurabiye', 'Damla Çikolatalı Kurabiye', 'Dışı çıtır, içi yumuşak.', bakery, nutTraces),
  item('tatli', 'yulafli-kurabiye', 'Yulaflı Kurabiye', 'Yulaf ve tarçın.', bakery, nutTraces),
  item('cheesecake', 'frambuazli-cheesecake', 'Frambuazlı Cheesecake', 'Frambuaz sosuyla.', bakery, nutTraces),
  item('cheesecake', 'fistikli-cheesecake', 'Antep Fıstıklı Cheesecake', 'Fırınlanmış, fıstıklı.', [...bakery, 'Sert kabuklu'], ['Yer fıstığı']),
  item('cheesecake', 'kurabiyeli-cheesecake', 'Kurabiyeli Cheesecake', 'Kakaolu kurabiye tabanı.', bakery, nutTraces),
  item('cheesecake', 'carkifelekli-cheesecake', 'Çarkıfelekli Cheesecake', 'Çarkıfelek ve frambuaz.', bakery, nutTraces),
]

export const events: CoffeeEvent[] = [
  { slug: 'evde-demlemeye-giris', title: 'Evde demlemeye giriş', summary: 'V60, french press ve moka pot ile aynı çekirdeği üç kez demliyoruz.', body: ['Aynı çekirdeği V60, french press ve moka pot ile arka arkaya demliyor, farkı yan yana tadıyoruz.', 'Atölye sonunda kendi damak zevkine uyan tarifi yazılı olarak yanında götürürsün. Ekipman ve kahve bizden.'], image: photo('barista'), date: '2027-01-10T14:00:00+03:00', durationMinutes: 120, storeName: 'Kavurma Evi Merter', capacity: 12, price: 750 },
  { slug: 'latte-art-atolyesi', title: 'Latte art atölyesi', summary: 'Süt dokusu ve kalp deseni. Önceden deneyim gerekmez.', body: ['Sütü doğru dokuya getirmeyi, fincanı tutmayı ve kalp desenini adım adım çalışıyoruz.', 'Her katılımcının kendi istasyonu var, bu yüzden kontenjan sekiz kişiyle sınırlı.'], image: photo('cheers'), date: '2027-01-17T13:00:00+03:00', durationMinutes: 150, storeName: 'Kadıköy Rıhtım', capacity: 8, price: 950 },
  { slug: 'kavurma-turu', title: 'Kavurma turu', summary: 'Çiğ çekirdekten pakete giden yolu kavurma makinesinin başında izle.', body: ['Çiğ çekirdeğin kavurma makinesine girişinden paketlenmesine kadar bütün aşamaları yerinde izliyoruz.', 'Tur sonunda o gün kavrulan kahveden birlikte tadıyoruz.'], image: photo('roaster'), date: '2027-01-24T11:00:00+03:00', durationMinutes: 90, storeName: 'Kavurma Evi Merter', capacity: 15, price: 0 },
  { slug: 'afrika-kahveleri-tadimi', title: 'Tadım günü: Afrika kahveleri', summary: 'Etiyopya, Kenya ve Ruanda kahvelerini yan yana tadıyoruz.', body: ['Etiyopya, Kenya ve Ruanda kahvelerini aynı oranla demleyip kör tadım yapıyoruz.', 'Tadım notu tutmayı ve asiditeyi ekşilikten ayırmayı uygulayarak öğreniyoruz.'], image: photo('drying'), date: '2027-02-07T15:00:00+03:00', durationMinutes: 90, storeName: 'Kızılay', capacity: 14, price: 450 },
]
