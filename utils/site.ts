/** Site kimliği tek yerde tutulur: logo, başlıklar, alt bilgi ve iletişim sayfası buradan okur. */
export const SITE_NAME = 'Demlab'

/** Her sayfanın en altında görünen uyarı: alt bilgide, giriş ve ödeme sayfalarında. */
export const SITE_NOTICE = 'Bu bir demo/clone ödev çalışmasıdır. Herhangi bir kâr amacı güdülmeden çeşitli teknikler kullanılarak klon site yapma çalışmasıdır. espressolab.com ile bağlantısı yoktur, gerçek satış yapılmaz.'

export const SITE_CONTACT = {
  address: 'Örnek Mah. Demo Cad. No: 3',
  city: 'Güngören / İstanbul',
  phone: '0212 000 00 00',
  email: 'iletisim@example.com',
  lat: 41.0105,
  lng: 28.8986,
} as const
