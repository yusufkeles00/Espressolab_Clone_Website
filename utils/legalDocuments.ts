import type { LegalDocument } from '~/types'

const updatedAt = '2026-12-20'

export const legalDocuments = {
  terms: {
    title: 'Kullanıcı Sözleşmesi', description: 'Sitenin kullanım koşulları.', updatedAt,
    sections: [
      { heading: 'Kapsam', paragraphs: ['Bu metin, demo mağazayı kullanırken geçerli olan kuralları anlatır. Siteyi kullanman bu kuralları kabul ettiğin anlamına gelir.'] },
      { heading: 'Üyelik', paragraphs: ['Üyelik için geçerli bir e-posta ve parola yeterlidir. Hesabının güvenliğinden sen sorumlusun.', 'Bu bir ders projesi olduğu için başka yerde kullandığın bir parolayı kullanma.'] },
      { heading: 'Siparişler', paragraphs: ['Sitede verilen siparişler simülasyondur. Ödeme alınmaz, ürün gönderilmez.'] },
      { heading: 'Değişiklikler', paragraphs: ['Koşullar güncellendiğinde sayfanın üstündeki tarih değişir.'] },
    ],
  },
  distanceSales: {
    title: 'Mesafeli Satış Sözleşmesi', description: 'Uzaktan satışa ilişkin örnek sözleşme.', updatedAt,
    sections: [
      { heading: 'Taraflar', paragraphs: ['Satıcı bölümünde demo mağaza, alıcı bölümünde siparişi veren üye yer alır.'] },
      { heading: 'Ürün ve bedel', paragraphs: ['Ürünün adı, adedi, birim fiyatı ve kargo bedeli sipariş özetinde gösterilir. Fiyatlara vergiler dahildir.'] },
      { heading: 'Teslimat', paragraphs: ['Siparişlerin iki iş günü içinde kargoya verildiği varsayılır. Teslimat adımı simüle edilir.'] },
      { heading: 'Cayma', paragraphs: ['Alıcı, açılmamış ürünü teslimden sonra 14 gün içinde iade edebilir. Ayrıntılar İptal ve İade Şartları sayfasındadır.'] },
    ],
  },
  preInformation: {
    title: 'Ön Bilgilendirme Formu', description: 'Sipariş öncesi bilgilendirme.', updatedAt,
    sections: [
      { heading: 'Satıcı bilgileri', paragraphs: ['Demhane, Örnek Mah. Demo Cad. No: 3, Güngören / İstanbul. E-posta: iletisim@example.com'] },
      { heading: 'Siparişten önce göreceklerin', paragraphs: ['Ürünün temel özellikleri, toplam fiyat, kargo ücreti ve teslimat süresi ödeme adımından önce gösterilir.'] },
      { heading: 'Şikâyet ve talepler', paragraphs: ['Sorularını iletişim sayfasındaki form üzerinden yazabilirsin.'] },
    ],
  },
  returns: {
    title: 'İptal ve İade Şartları', description: 'Sipariş iptali, iade ve değişim koşulları.', updatedAt,
    sections: [
      { heading: 'İptal', paragraphs: ['Kargoya verilmemiş siparişi Siparişlerim sayfasından iptal edebilirsin.'] },
      { heading: 'İade süresi', paragraphs: ['Açılmamış ürünler teslimden sonraki 14 gün içinde iade edilebilir.'] },
      { heading: 'İade edilemeyen ürünler', paragraphs: ['Paketi açılmış kahve, çay ve atıştırmalıklar sağlık ve hijyen nedeniyle iade alınmaz. Kusurlu ürünler bu kuralın dışındadır.'] },
      { heading: 'Değişim', paragraphs: ['Yanlış öğütme tipi veya renk geldiyse ürün ücretsiz değiştirilir.'] },
      { heading: 'Geri ödeme', paragraphs: ['Onaylanan iadenin bedeli, ödeme yapılan yönteme 14 gün içinde aktarılır. Demo mağazada bu adım yalnızca ekranda gösterilir.'] },
    ],
  },
  privacy: {
    title: 'Kişisel Veri Aydınlatma Metni', description: 'Hangi verilerin neden tutulduğu.', updatedAt,
    sections: [
      { heading: 'Tutulan veriler', paragraphs: ['Üye olursan ad, e-posta, adres, sepet, favori ve sipariş bilgilerin Firebase üzerinde saklanır. Misafir sepeti yalnızca kendi tarayıcında durur.'] },
      { heading: 'Kullanım amacı', paragraphs: ['Veriler yalnızca projenin özelliklerini göstermek için kullanılır. Reklam veya profil çıkarma yapılmaz.'] },
      { heading: 'Erişim', paragraphs: ['Güvenlik kuralları her üyenin yalnızca kendi verisine erişmesine izin verir. Proje sahibi, yönetim panelinden kayıtları görebilir.'] },
      { heading: 'Hakların', paragraphs: ['Verilerinin silinmesini iletişim formundan isteyebilirsin. Gerçek adres veya telefon yerine örnek bilgi kullanmanı öneririz.'] },
    ],
  },
  security: {
    title: 'Bilgi Güvenliği', description: 'Projede uygulanan güvenlik önlemleri.', updatedAt,
    sections: [
      { heading: 'Parolalar', paragraphs: ['Parolalar bu uygulamada saklanmaz; giriş işlemini Firebase Authentication yürütür.'] },
      { heading: 'Ödeme bilgileri', paragraphs: ['Ödeme formu yalnızca simülasyondur. Kart bilgisi kaydedilmez ve hiçbir yere gönderilmez. Gerçek kart numarası yazma.'] },
      { heading: 'Bildirim', paragraphs: ['Bir açık fark edersen iletişim sayfasından yazabilirsin.'] },
    ],
  },
  cookies: {
    title: 'Çerez Politikası', description: 'Tarayıcıda saklanan bilgiler.', updatedAt,
    sections: [
      { heading: 'Ne saklanıyor?', paragraphs: ['Sepetin ve favorilerin tarayıcının yerel deposunda tutulur. Üye girişi yaparsan Firebase oturum bilgisi de burada saklanır.'] },
      { heading: 'Ne saklanmıyor?', paragraphs: ['Reklam, analiz veya üçüncü taraf izleme çerezi kullanılmaz.'] },
      { heading: 'Harita görselleri', paragraphs: ['Mağaza haritaları OpenStreetMap sunucularından yüklenir. Haritayı açtığında tarayıcın bu sunuculara istek gönderir.'] },
      { heading: 'Nasıl silinir?', paragraphs: ['Tarayıcı ayarlarından site verilerini temizlediğinde sepetin ve favorilerin silinir.'] },
    ],
  },
  cookieNotice: {
    title: 'Çerez Aydınlatma Metni', description: 'Zorunlu tarayıcı kayıtlarının amacı.', updatedAt,
    sections: [
      { heading: 'Amaç', paragraphs: ['Bu metin, sitenin çalışması için tarayıcında tutulan kayıtların ne işe yaradığını açıklar.'] },
      { heading: 'Zorunlu kayıtlar', paragraphs: ['Sepet: eklediğin ürünler ve indirim kodu, sayfayı kapatsan da kaybolmasın diye saklanır.', 'Favoriler: beğendiğin ürünlerin listesi saklanır.', 'Oturum: üye girişi yaptığında girişin açık kalması için saklanır.'] },
      { heading: 'Süre', paragraphs: ['Kayıtlar sen silene kadar kendi cihazında kalır. Sepeti boşalttığında ilgili kayıt da boşalır.'] },
      { heading: 'Tercihlerin', paragraphs: ['İsteğe bağlı çerez kullanılmadığı için onay penceresi gösterilmez.'] },
    ],
  },
} satisfies Record<string, LegalDocument>
