import type { AppUser, Review } from '~/types'

/**
 * Yalnızca Firebase ayarı olmadan çalışan yerel modda kullanılan örnek hesap.
 * Gerçek bir hesap değildir; bilgiler README'de de yazar.
 */
export const demoAccount: { user: AppUser; password: string } = {
  user: { uid: 'demo-user', email: 'demo@example.com', displayName: 'Deniz Demir' },
  password: 'demo1234',
}

const address = { title: 'Ev', fullName: 'Deniz Demir', phone: '05550000000', city: 'İstanbul', district: 'Kadıköy', line: 'Örnek Mah. Demo Sok. No: 1 Daire: 2', postalCode: '34710' }

export const demoData = {
  user: {
    profile: { firstName: 'Deniz', lastName: 'Demir', email: demoAccount.user.email, phone: '05550000000', createdAt: '2026-11-02T10:00:00.000Z' },
    addresses: [{ ...address, id: 'demo-address' }],
    orders: [{
      id: 'demo-order',
      number: 'DL00001024',
      createdAt: '2026-12-10T14:32:00.000Z',
      status: 'delivered' as const,
      items: [
        { productId: 'p001', slug: 'kolombiya-huila-pitalito-250-g', name: 'Kolombiya Huila Pitalito 250 g', image: '/images/products/kolombiya-huila-pitalito-250-g.webp', variantLabel: 'V60', unitPrice: 520, quantity: 1 },
        { productId: 'p003', slug: 'etiyopya-yirgacheffe-kochere-250-g', name: 'Etiyopya Yirgacheffe Kochere 250 g', image: '/images/products/etiyopya-yirgacheffe-kochere-250-g.webp', variantLabel: 'Çekirdek', unitPrice: 590, quantity: 1 },
      ],
      address,
      shipping: { id: 'standard' as const, label: 'Standart Kargo', price: 0 },
      payment: { holder: 'DENIZ DEMIR', last4: '4242', installments: 1 },
      totals: { subtotal: 1110, discount: 0, shipping: 0, total: 1110 },
      couponCode: null,
    }],
    cart: null,
    favorites: ['p003'],
  },
  reviews: [
    { id: 'demo-review-1', productId: 'p001', productSlug: 'kolombiya-huila-pitalito-250-g', productName: 'Kolombiya Huila Pitalito 250 g', userId: 'demo-user', userName: 'Deniz D.', rating: 5, text: 'V60 ile demledim, karamel tadı çok belirgin. Öğütüm tam kıvamındaydı.', createdAt: '2026-12-14T09:10:00.000Z' },
    { id: 'demo-review-2', productId: 'p001', productSlug: 'kolombiya-huila-pitalito-250-g', productName: 'Kolombiya Huila Pitalito 250 g', userId: 'demo-other', userName: 'Elif A.', rating: 4, text: 'Sütlü içeceklerde de güzel duruyor. Paket biraz daha büyük olabilirdi.', createdAt: '2026-12-08T18:45:00.000Z' },
  ] satisfies Review[],
}
