import type { NavLink } from '~/types'

export interface LinkGroup {
  title: string
  links: NavLink[]
}

export const corporateLinks: NavLink[] = [
  { label: 'KAHVE ve BİZ', to: '/kurumsal/kahve-ve-biz' },
  { label: 'SÜRDÜRÜLEBİLİRLİK', to: '/kurumsal/surdurulebilirlik' },
  { label: 'MAĞAZALAR', to: '/kurumsal/magazalar' },
  { label: 'FRANCHISING', to: '/kurumsal/franchising' },
]

/** KEŞFET açılır menüsü */
export const discoverLinks: NavLink[] = [
  { label: 'MENÜ', to: '/kurumsal/menu' },
  { label: 'BLOG', to: '/kurumsal/blog' },
  { label: 'KAMPANYALAR', to: '/kurumsal/kampanyalar' },
  { label: 'DEM KULÜP', to: '/kurumsal/kulup' },
  { label: 'ETKİNLİKLER', to: '/kurumsal/etkinlikler' },
  { label: 'KARİYER', to: '/kurumsal/kariyer' },
  { label: 'İLETİŞİM', to: '/kurumsal/iletisim' },
]

const categoryLinks: LinkGroup = {
  title: 'Kategoriler',
  links: [
    { label: 'Tüm Ürünler', to: '/alisveris/urunler' },
    { label: 'Kahveler', to: categoryPath('kahve') },
    { label: 'Çaylar', to: categoryPath('caylar') },
    { label: 'Aksesuarlar', to: categoryPath('aksesuar') },
    { label: 'Termoslar', to: categoryPath('termos') },
    { label: 'Fırsatlar', to: '/kurumsal/kampanyalar' },
  ],
}

/** Alt bilgi, kurumsal sayfalarda ve mağazada farklı bağlantılar gösterir. */
export const footerGroups: Record<'corporate' | 'shop', LinkGroup[]> = {
  corporate: [
    {
      title: 'Kurumsal',
      links: [
        { label: 'Ana Sayfa', to: '/' },
        { label: 'Kahve ve Biz', to: '/kurumsal/kahve-ve-biz' },
        { label: 'Sürdürülebilirlik', to: '/kurumsal/surdurulebilirlik' },
        { label: 'Mağazalar', to: '/kurumsal/magazalar' },
      ],
    },
    {
      title: 'Hizmetler',
      links: [
        { label: 'Franchising', to: '/kurumsal/franchising' },
        { label: 'Online Mağaza', to: '/alisveris' },
        { label: 'Sıkça Sorulan Sorular', to: '/kurumsal/destek' },
      ],
    },
    categoryLinks,
    {
      title: 'Yardım',
      links: [
        { label: 'Kişisel Veri Aydınlatma Metni', to: '/alisveris/kvkk' },
        { label: 'Bilgi Güvenliği', to: '/kurumsal/bilgi-guvenligi' },
        { label: 'Çerez Politikası', to: '/cerez-politikasi' },
        { label: 'Çerez Aydınlatma Metni', to: '/cerez-aydinlatma-metni' },
      ],
    },
  ],
  shop: [
    {
      title: 'Yardım',
      links: [
        { label: 'Kullanıcı Sözleşmesi', to: '/alisveris/kullanici-sozlesmesi' },
        { label: 'Mesafeli Satış Sözleşmesi', to: '/alisveris/mesafeli-satis-sozlesmesi' },
        { label: 'Ön Bilgilendirme Formu', to: '/alisveris/on-bilgilendirme-formu' },
        { label: 'İptal ve İade Şartları', to: '/alisveris/iptal-ve-iade-sartlari' },
        { label: 'Kişisel Veri Aydınlatma Metni', to: '/alisveris/kvkk' },
      ],
    },
    categoryLinks,
  ],
}
