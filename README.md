# Demhane

Web Programlama dersi dönem projesi: [espressolab.com](https://espressolab.com/) ön yüzünün Nuxt 3 ile, yalnızca eğitim amacıyla yeniden geliştirilmiş hali. Düzen, ölçüler, renkler ve sayfa yapısı hedef siteye göre kuruldu. Marka adı, logo ve metinler özgündür. Yayımlanmaz, gerçek satış yapmaz.

**Neden bu site?** Kurumsal bölümü ve online mağazası ayrı düzenlere sahip. Bu yapı SSR, SSG ve CSR modlarını aynı projede anlamlı biçimde kullanmaya uygun.

## Kurulum
Node 22.12 veya üstü gerekir.

```bash
npm install
npm run api   # 1. terminal: http://localhost:3001/api
npm run dev   # 2. terminal: http://localhost:3000
```

Varsayılan ayarlarla çalışır. Port veya Firebase bilgisi değişecekse `.env.example` dosyasını `.env` adıyla kopyalayıp doldur.

| Komut | İşlev |
|---|---|
| `npm run build` / `npm run preview` | Üretim derlemesi ve önizleme (API açık olmalı) |
| `npm run generate` | Statik sayfaların HTML çıktısı |
| `npm run typecheck` | TypeScript denetimi |
| `npm run seed` | Örnek veriyi yeniden üretir |
| `npm run photos` | Eksik fotoğrafları Wikimedia Commons'tan indirir |

## Klasör yapısı
```
components/   atoms, molecules, organisms
layouts/      default (kurumsal), shop (mağaza)
pages/        dosya tabanlı rotalar
composables/  arayüzden ayrılmış mantık
stores/       cart, favorites, catalog, ui
types/        paylaşılan tipler
utils/        saf yardımcılar, ikonlar, statik metinler
plugins/      sepetin tarayıcıda saklanması, modal kapatma
server-api/   Express: routes, lib, data (JSON), scripts (seed, photos)
tools/        ürün görsellerini üreten 3B sahne (çalıştırmak için gerekmez)
```

## Görseller
- **Ürünler:** `tools/renders` içindeki 3B modellerden üretildi.
- **Fotoğraflar:** Telifsiz (CC0 veya kamu malı). Kaynak ve fotoğrafçı listesi: `public/images/photos/KAYNAKLAR.md`.

## Harita
Mağaza haritaları Leaflet ile çizilir, harita görselleri OpenStreetMap'ten gelir. İnternet yoksa işaretler görünür, zemin boş kalır.

## Sayfalar ve render modları
| Rota | Sayfa | Mod | Gerekçe |
|---|---|---|---|
| `/` | Kurumsal ana sayfa | SSR | SEO, sık değişen içerik |
| `/alisveris` | Mağaza ana sayfası | SSR | SEO, kampanya ve stok değişir |
| `/alisveris/urunler` | Tüm ürünler | SSR | Filtreli adresler paylaşılabilir |
| `/alisveris/urunler/cok-satanlar`, `/yeni-urunler` | Hazır listeler | SSR | SEO |
| `/alisveris/[slug]-c` | Kategori | SSR | SEO |
| `/alisveris/[slug]-e` | Ürün detay | SSR | SEO, fiyat ve stok güncel olmalı |
| `/alisveris/marka/[slug]` | Marka | SSR | SEO |
| `/alisveris/ara` | Arama sonuçları | SSR | Sonuç her sorguda değişir |
| `/kurumsal/kampanyalar`, `/[slug]` | Kampanyalar | SSR | Tarihli içerik |
| `/kurumsal/blog`, `/blog/[slug]` | Blog | SSR | SEO |
| `/kurumsal/magazalar`, `/[slug]` | Mağaza bulucu ve detayı | SSR | SEO, liste API'den gelir |
| `/kurumsal/menu`, `/kurumsal/alerjen-tablosu` | Menü ve alerjenler | SSR | Mevsime göre değişir |
| `/kurumsal/etkinlikler`, `/[slug]` | Etkinlikler | SSR | Tarihli içerik |
| `/kurumsal/kahve-ve-biz` | Hakkımızda | SSG | Nadiren değişir |
| `/kurumsal/surdurulebilirlik` | Sürdürülebilirlik | SSG | Nadiren değişir |
| `/kurumsal/franchising` | Başvuru formu | SSG | İçerik sabit, form istemcide çalışır |
| `/kurumsal/kariyer` | İş başvurusu | SSG | İçerik sabit, form istemcide çalışır |
| `/kurumsal/kulup` | Sadakat programı | SSG | Nadiren değişir |
| `/kurumsal/destek` | SSS | SSG | Nadiren değişir |
| `/kurumsal/iletisim` | İletişim | SSG | Nadiren değişir |
| `/kurumsal/bilgi-guvenligi` | Bilgi güvenliği | SSG | Yasal metin |
| `/alisveris/kullanici-sozlesmesi` | Kullanım koşulları | SSG | Yasal metin |
| `/alisveris/mesafeli-satis-sozlesmesi` | Mesafeli satış | SSG | Yasal metin |
| `/alisveris/on-bilgilendirme-formu` | Ön bilgilendirme | SSG | Yasal metin |
| `/alisveris/iptal-ve-iade-sartlari` | İade koşulları | SSG | Yasal metin |
| `/alisveris/kvkk` | Gizlilik | SSG | Yasal metin |
| `/cerez-politikasi`, `/cerez-aydinlatma-metni` | Çerez metinleri | SSG | Yasal metin |
| `/alisveris/sepetim` | Sepet | CSR | Kullanıcıya özel, SEO gerekmez |

## Express uçları
Tümü GET, kök adres `http://localhost:3001/api`.

| Uç | Parametreler |
|---|---|
| `/health` | |
| `/products` | `category, brand, minPrice, maxPrice, inStock, onSale, badge, q, ids, sort, page, limit` |
| `/products/:slug`, `/products/:slug/similar` | |
| `/categories`, `/categories/:slug` | |
| `/brands`, `/brands/:slug` | |
| `/search` | `q` zorunlu; `/products` parametreleri geçerli |
| `/search/suggestions` | `q` |
| `/banners` | `placement=home\|shop` |
| `/campaigns`, `/campaigns/:slug` | |
| `/blog` | `tag, sort=newest\|oldest, page, limit` |
| `/blog/:slug` | |
| `/stores` | `country, city, district, q` |
| `/stores/:slug` | |
| `/menu` | |
| `/events`, `/events/:slug` | |

Hatalar `{ "error": { "code", "message" } }` biçiminde, 400, 404 veya 500 koduyla döner.

## Bilinen eksikler
- Giriş, kayıt, ödeme ve hesap sayfaları ile Firebase bağlantısı 2. aşamada eklenecek.
- Demo kuponları (`DEMO10`, `DEMO20`) istemcide doğrulanır; gerçek bir sitede bu iş sunucuda yapılır.
- Dil menüsündeki İngilizce seçeneği yalnızca bilgi mesajı gösterir; çeviri yoktur.
- İletişim, franchising, kariyer ve etkinlik formları doğrulanır ama bir yere gönderilmez.
