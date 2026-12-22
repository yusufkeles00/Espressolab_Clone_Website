import type { FaqItem } from '~/types'

export const faqItems: FaqItem[] = [
  { category: 'Sipariş', question: 'Siparişimi nasıl iptal ederim?', answer: 'Kargoya verilmemiş siparişi Siparişlerim sayfasından iptal edebilirsin.' },
  { category: 'Sipariş', question: 'İndirim kodunu nereye yazıyorum?', answer: 'Sepet sayfasında "Kupon kodu ekle" alanı var. Bir siparişte tek kod kullanılır.' },
  { category: 'Sipariş', question: 'Üye olmadan sepet oluşturabilir miyim?', answer: 'Evet. Sepetin tarayıcında saklanır; ödeme adımında giriş yapman istenir.' },
  { category: 'Kargo', question: 'Kargo ücreti ne kadar?', answer: '750 TL ve üzeri siparişlerde kargo ücretsizdir. Altındaki siparişlerde 79,90 TL kargo ücreti eklenir.' },
  { category: 'Kargo', question: 'Siparişim ne zaman yola çıkar?', answer: 'Siparişler iki iş günü içinde kargoya verilir. Çekirdek kahveler sipariş haftasında kavrulur.' },
  { category: 'İade', question: 'Açtığım kahveyi iade edebilir miyim?', answer: 'Paketi açılmış gıda ürünleri iade alınmaz. Ürün kusurluysa iletişim formundan bize yaz.' },
  { category: 'İade', question: 'Yanlış öğütme tipi geldi, ne yapmalıyım?', answer: 'Fotoğrafla birlikte iletişim formunu doldur; doğru ürünü ücretsiz göndeririz.' },
  { category: 'Ürün', question: 'Hangi öğütme tipini seçmeliyim?', answer: 'Evde kullandığın ekipmana göre seç. Değirmenin varsa "Çekirdek" seçip demlemeden hemen önce öğüt.' },
  { category: 'Ürün', question: 'Kahveyi nasıl saklamalıyım?', answer: 'Kendi paketinde, ağzı kapalı, ışıktan ve ısıdan uzak tut. Buzdolabına koyma.' },
  { category: 'Hesap', question: 'Parolamı unuttum.', answer: 'Giriş sayfasındaki "Parolamı unuttum" bağlantısından sıfırlama e-postası isteyebilirsin.' },
]
