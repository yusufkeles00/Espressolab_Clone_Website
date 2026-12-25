# Yapay zeka kullanım günlüğü

Araç: Claude (Opus 5.5). Kod Claude tarafından yazıldı; kararlar ve kontrol Yusuf Keleş'e ait.

## 1. Planlama (21.12.2026)
- **İstem:** Hocanın gereksinim belgesi verildi. Espressolab için klasör yapısı, çalışma düzeni ve açık soruların kararlaştırılması istendi.
- **Çıktı:** Sayfa envanteri, render modu dağılımı ve iş bölümü.
- **Kararlar:** Nuxt 3 (hoca onayladı), düz CSS, ad olarak Espressolab_Clone, bonuslar şimdilik yok.
- **Ajan hatası:** İlk incelemede sitede favori özelliği olmadığı söylendi. Site tarayıcıda açılınca kalp düğmesi görüldü ve plan düzeltildi.
- **Benim kontrolüm:** Gereksinim belgesine göre Espressolab'i inceledi ve bazı planlar yaptı. İlerleme şeklini anlattı. Bu dosyaya yapılan adımları yazıyor ve ben de her adımda kontrol sağlayıp açıklama yazıyorum.

## 2. İskelet ve tipler (21.12.2026)
- **İstem:** Kararlara göre projeye başlanması.
- **Çıktı:** `nuxt.config.ts`, `types/`, CSS değişkenleri.
- **Sorun ve düzeltme:** `ref` gibi otomatik import'lar `any` tipine düşüyordu. Sebep: `vue` ve `vue-router` doğrudan bağımlılık değildi. `package.json`'a eklenince tip denetimi geçti.
- **Benim kontrolüm:** İlk yapıyı ve temel CSS değişkenlerini oluşturdu. 'nuxt.config.ts', içinde 'routeRules' te her sayfanın render (nasıl oluşturulacağı) belirlendi (SSR, SSG, CSR). 'npm run typecheck'te hata çıkmadı
Bunlar sabitlik ve değişkenlik türlerine göre ayrılıyor. Bazı değişkenlerin içeriği çok sık değişir (SSO). Bazzıları nadiren değişir (SSG). Bazıları da kullanıcıya özel (CSR).

## 3. Örnek veri ve görseller (21.12.2026)
- **Çıktı:** 117 ürün, 19 kategori, 8 marka ve kodla çizilen özgün SVG görseller (`server-api/scripts`).
- **Sorun ve düzeltme:** `<img>` içindeki SVG web fontu kullanamadığı için etiketler taşıyordu; yazı boyutu alana göre hesaplanır oldu. Beyaz kupada beyaz işaret görünmüyordu; renge göre seçim eklendi.
- **Benim kontrolüm:** Server dataları için görseller buldu. Ve ürünler için 'products.json' dosyası oluşturdu. Burda oldukça detaylı ürün bilgileri mevcut. Adı, çeşidi, kategorisi, hikayesi, demleme çeşidi (products.json) Ve ilgili ürünün icon veya resim dosya adreslerinin bilgileride tututluyor. Fotoğraf lisansları 'KAYNAKLAR.md' içerisinde tutuluyor.

## 4. Express API (21.12.2026)
- **Çıktı:** 18 GET ucu; filtre, sıralama, sayfalama ve tutarlı hata gövdesi.
- **Doğrulama:** Her uç `curl` ile denendi; geçersiz `sort` ve `page` değerlerinin 400, olmayan kayıtların 404 döndüğü görüldü.
- **Benim kontrolüm:** Adı geçen GET işlemlerini gerçekleştiren kodları yazdı. Hepsi için mantığa göre formüllerle istenilen yerde o şekilde verilmesi sağlandı. Hata gövdeleri de yapıldı.
sort = abc ile 400 hatası, olmayan ürün için de 404 hatası aldım.

## 5. Bileşen kütüphanesi (21.12.2026)
- **Çıktı:** 17 atom, 22 molecule, 21 organism.
- **Değerlendirme:** Modal ve çekmeceler yerel `<dialog>` üzerine kuruldu; odak kilidi ve Esc tuşu için ek paket gerekmedi.
- **Benim kontrolüm:** Atom, molekül ve organizma katmanları ile yapı kuruldu. Atom yapısında ör. 'BaseButton.vue' hiç bir şeye bağımlı değil. Molekül yapısından 'QuantitySelector.vue' ise sadece prop ve emit kullanıyor. Organizmadan 'ProductCard.vue', userCart kullanıyor.

## 6. Mağaza sayfaları ve sepet (21.12.2026)
- **Çıktı:** Listeleme, arama, ürün detay, marka ve sepet sayfaları. Filtreler URL'de tutulur.
- **Sorun ve düzeltme:** Sepet tarayıcı deposundan erken okunursa sunucu HTML'i ile uyuşmazlık oluşur; okuma `app:suspense:resolve` sonrasına alındı.
- **Doğrulama:** Seçenekli ürün ekleme, kupon, yenileme sonrası sepetin korunması ve geri tuşu tarayıcıda otomatik denendi.
- **Benim kontrolüm:** Filtrelenmiş bir sayfayı artık adreste tutabiliyor ve görünüyor. İstenirse paylaşılabilir bu şekilde. Sepet tarayıcının kendi deposunda (localStorage) saklanıyor; bu yüzden sayfa yenilense de silinmiyor.. İndirimler uygulanabiliyor.

## 7. Kurumsal ve statik sayfalar (21.12.2026)
- **Çıktı:** 7 kurumsal SSR sayfası ve 12 statik sayfa.
- **Doğrulama:** 33 adres masaüstü, tablet ve mobil genişlikte açıldı; yatay taşma ve konsol hatası arandı.
- **Benim kontrolüm:** Statik yani sabit sayfalar (Hakkımızda, SSS, iletişim ve yasal sayfalar) yazıldı. Değişmeyen sayfalar HTML buildi sırasında üretildi (SSG).

## 8. Hedef siteye yaklaştırma (21.12.2026)
- **İstem:** Sitenin ölçü ve oranlarıyla hedefe tam benzemesi. Hoca, siteden veya benzerlerinden resim kullanılabileceğini ayrıca bildirdi.
- **Çıktı:** Hedef sayfaların ölçüleri tarayıcıda okundu ve bileşenlere uygulandı. Ana sayfaya hikâye sekmeleri, mağaza fotoğrafları, sürdürülebilirlik ve mobil tanıtım bölümleri eklendi. Çizimlerin yerini 3B ürün görselleri ve 52 telifsiz fotoğraf aldı.
- **Karar:** Site kendi adını taşıyor (Demhane). Claude, giriş ve ödeme içeren bir sitede Espressolab adını ve logosunu kullanmayı kabul etmedi.
- **Ajan hatası:** İlk sürümde ana sayfanın dört bölümü atlanmıştı; hedef sayfa baştan sona kaydırılarak incelenince tamamlandı.
- **Benim kontrolüm:** Site tekrardan tamamen tarandı ve oranlar düzeyinde düzenlemeler yapıldı. Eksik sayfalar düzenlendi. Site adı ve bilgiler tek dosyadan geliyor: 'site.ts'

## 9. Tüm sayfaların yeniden denetimi (22.12.2026)
- **İstem:** Üç eksik bildirildi: ana sayfadaki kartlarda üzerine gelince "Sepete Ekle", aynı bölümdeki bağlantının mağaza ana sayfasına gitmesi, mağazanın altındaki uzun yazı. Benzer küçük farkların da bulunup düzeltilmesi istendi.
- **Çıktı:** Bütün sayfalar hedefle karşılaştırıldı. Adres yapısı, üst ve alt alanlar, ürün kartları, sepet, blog, menü, formlar ve mağaza haritası yeniden düzenlendi. Alerjen tablosu, kariyer, kulüp, mağaza ve etkinlik detay sayfaları eklendi.
- **Ajan hatası:** Toplu metin değiştirme `brandPath` fonksiyonunu kendini çağırır hale getirdi ve ürün sayfaları 500 verdi. Tip denetimi bunu yakalamadı; sayfalar tarayıcıda açılınca bulundu.
- **Sorun ve düzeltme:** `StoreMap.client.vue` haritayı çizmiyordu, çünkü `.client` bileşenlerde içerik `onMounted` anından sonra geliyor. Öğenin kendisi beklenerek çözüldü.
- **Benim kontrolüm:** Bildirilen eksiklere göre tamamlamalar yapıldı. Adres kalıbı orjinal siteye göre düzenlendi.

## 10. Kimlik, ödeme ve hesap sayfaları (22.12.2026)
- **İstem:** 2. aşama: Firebase ile giriş, kayıt, şifre sıfırlama, ödeme adımları, sipariş onayı, hesap sayfaları ve ürün yorumları.
- **Çıktı:** 13 yeni sayfa, 3 layout (auth, checkout, account), 3 middleware, auth ve checkout store'ları, `firestore.rules`. Kullanıcı verisi `services/backend.ts` arayüzünden geçiyor; Firebase ayarı yoksa aynı arayüzü tarayıcıda uygulayan yerel demo modu devreye giriyor.
- **Karar:** Yerel mod, hocanın projeyi `.env` olmadan da çalıştırabilmesi için eklendi. Kart numarası kaydedilmiyor, siparişe yalnızca son dört hane yazılıyor.
- **Sorun ve düzeltme:** Sepet, sunucuda çizilen sayfalarda hidrasyondan sonra okunuyordu. Yalnızca tarayıcıda çizilen ödeme sayfalarında bu bekleme middleware'den sonraya kaldığı için `cart-not-empty` sepeti boş sanıyordu. Hidrasyon yoksa sepet hemen okunur oldu.
- **Sorun ve düzeltme:** Telefonda hesap menüsünün yatay kaydırma şeridi sayfa sütununu 839 piksele genişletiyordu; sütuna `minmax(0, 1fr)` verildi.
- **Sorun ve düzeltme:** Firebase'e bağlanınca üyelik "Beklenmeyen bir sorun oluştu" diyordu; mesaj Firebase'in asıl hata kodunu gizliyordu. Sebep, konsolda E-posta/Şifre giriş yönteminin açılmamış olmasıydı. Sık görülen ayar hataları (giriş yöntemi kapalı, hatalı `.env`, veritabanı yok) Türkçe mesaja çevrildi, tanınmayan hatalarda asıl kod gösterilir oldu ve Firestore istekleri 15 saniyede kesiliyor.
- **Doğrulama:** Yerel modda giriş, hatalı şifre, kayıt, şifre sıfırlama, giriş modalı, yorum, adres ekleme/silme, üç adımlı ödeme, sipariş onayı, profil güncelleme ve çıkış tarayıcıda otomatik denendi. Firebase modu Yusuf'un kendi projesiyle denenecek.
- **Benim kontrolüm:** Üye girişinde, hesap oluşturuken bir hata aldım. Sonra firestore da Eposta/Şİfre girişinin aktif olmadığını anlayıp düzelttim. Sonrasında kullanıcı ve dolaylı tüm etkileşimleri (favori, yorum, sipariş, profil) test ettim.

## 11. Uyarı metni ve yeni marka adı (25.12.2026)
- **İstem:** Her sayfanın altına demo/klon uyarısı eklenmesi ve marka adının değişmesi.
- **Karar:** Claude, tasarımı birebir aynı ve giriş ile kart formu olan bir sitede gerçek markayla karışabilecek bu iki adı kullanmadı. Hocanın belgesi marka adı için bir şey istemiyor, logonun kopyalanmasını ise yasaklıyor. Ad **Demlab** oldu; kahve çekirdeği işareti aynı kaldı.
- **Çıktı:** Uyarı metni `utils/site.ts` içindeki `SITE_NOTICE` sabitinden alt bilgiye, giriş ve ödeme sayfalarına geliyor. Site adı aynı dosyadaki `SITE_NAME` ile tek yerden değişti. Sipariş numaraları artık DL ile başlıyor. Yerel demo modunun tarayıcı anahtarı değiştiği için o moddaki eski kayıtlar sıfırlandı; Firebase verisi etkilenmedi.
- **Benim kontrolüm:** Marka adı düzenlemesini yaptım son olarak.
