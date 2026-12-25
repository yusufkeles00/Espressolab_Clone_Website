# AGENTS.md: yapay zeka ajanı kuralları

Bu depo (Demhane), Web Programlama dersinin dönem projesidir: espressolab.com ön yüzünün Nuxt 3 ile, eğitim amacıyla yeniden geliştirilmesi. Her ajan (Claude, Cursor, Copilot vb.) aşağıdaki kurallara uyar.

## Teknoloji yığını
- Nuxt 3 (3.21.x, sürüm sabit), Vue 3, TypeScript strict, Pinia
- Express 5 + yerel JSON (`server-api/`): herkese açık katalog verisi
- Firebase Auth + Firestore: kullanıcıya özel veri
- Düz CSS: `assets/css/tokens.css` değişkenleri + bileşen içinde `<style scoped>`. Tailwind veya hazır bileşen kütüphanesi eklenmez.

## Komutlar
- `npm run api`: Express, port 3001
- `npm run dev`: Nuxt, port 3000
- `npm run typecheck`, `npm run build`, `npm run generate`: üçü de hatasız olmalı
- `npm run seed`: örnek veriyi yeniden üretir
- `npm run photos`: `server-api/data/photos.json` listesindeki fotoğrafları indirir

## Atomic Design
| Katman | Klasör | Kural |
|---|---|---|
| Atom | `components/atoms` | Başka bileşene bağımlı değildir. Store ve API çağrısı yoktur. Adı `Base` ile başlar. |
| Molecule | `components/molecules` | Atomların birleşimidir. Yalnızca prop, emit ve v-model kullanır. Store'a erişmez. |
| Organism | `components/organisms` | Bağımsız arayüz bölümüdür. Composable ve store kullanabilir. |
| Template | `layouts` | Yerleşim ve slot. Veri çekmez. |
| Page | `pages` | Veriyi `usePageData` / `useProducts` ile çeker, organism'leri birleştirir. |

Bağımlılık yönü: page → organism → molecule → atom. Ters yönde import yasaktır.

## TypeScript
- Açık `any` yasaktır. Bilinmeyen veri `unknown` ile alınır ve daraltılır.
- Paylaşılan tipler `types/` altındadır ve `~/types` üzerinden import edilir.
- Express cevapları `ApiResponse<T>`, `PaginatedResponse<T>` veya `ProductListResponse<T>` zarfıyla döner.

## İsimlendirme
- Bileşen: PascalCase. Composable: `useX`. Store: `useXStore`. Dosya adı içerikle aynıdır.
- Kategori adresi `-c`, ürün adresi `-e` ile biter; bağlantılar `utils/routes.ts` fonksiyonlarıyla üretilir.
- Rotalar ve arayüz metinleri Türkçe, kod adları İngilizcedir.
- Commit: `tür(kapsam): özet`. Örnek: `feat(cart): add coupon support`

## Veri ve render
- Yeni sayfa eklenince render modu `nuxt.config.ts` içindeki `routeRules`'a ve README tablosuna yazılır.
- Veri çeken her sayfada yükleme, hata ve boş durum bulunur.
- `.client.vue` bileşenlerinde öğeye `onMounted` yerine `watch(ref)` ile erişilir.
- Kullanıcıya özel veri yalnızca `useBackend()` üzerinden okunur ve yazılır; sayfalar Firebase'i doğrudan import etmez. Yeni bir işlem `services/backend.ts` arayüzüne, Firebase ve yerel sürüme birlikte eklenir.
- Firestore'a yeni yol eklenirse `firestore.rules` aynı commit'te güncellenir.
- Kart numarası, CVC ve şifre hiçbir store'a, localStorage'a veya Firestore'a yazılmaz.
- Tarayıcıya özgü veriler (localStorage, Firebase) hidrasyondan sonra okunur.

## Yapılmaması gerekenler
- Hedef sitenin adını, logosunu veya metinlerini kullanma. Site adı `utils/site.ts` içindedir.
- Yeni fotoğraf yalnızca telifsiz kaynaktan, `photos.json` listesine yazar bilgisiyle eklenir.
- Hedef sitenin API'lerine istek atma.
- `.env` dosyasını okuma, anahtar isteme, anahtarı koda veya log'a yazma.
- json-server veya hazır e-ticaret şablonu kullanma.
- Options API kullanma. `v-html` yalnızca `BaseIcon` içindeki sabit ikon tablosu için kullanılır.
- Kod çalıştırılıp denenmeden commit önerme. Tek seferde dev commit yapma.
- Var olduğundan emin olmadığın paket veya API'yi kullanma; önce doğrula.
