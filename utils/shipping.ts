import type { ShippingMethod } from '~/types'

export const EXPRESS_FEE = 129.9

/** Kargo seçenekleri. Standart kargonun ücreti sepet tutarına göre değişir. */
export const shippingMethods = (standardFee: number): ShippingMethod[] => [
  { id: 'standard', label: 'Standart Kargo', description: '2-4 iş günü içinde teslim', price: standardFee },
  { id: 'express', label: 'Hızlı Kargo', description: 'Saat 14.00\'e kadar verilen siparişler ertesi gün kapında', price: EXPRESS_FEE },
  { id: 'pickup', label: 'Mağazadan Teslim Al', description: 'Kavurma Evi Merter, hazır olunca SMS ile haber verilir', price: 0 },
]
