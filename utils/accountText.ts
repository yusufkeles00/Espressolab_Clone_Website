import type { BackendErrorCode } from '~/services/backend'
import { BackendError } from '~/services/backend'
import type { OrderStatus } from '~/types'

const messages: Record<BackendErrorCode, string> = {
  'invalid-credentials': 'E-posta veya şifre hatalı.',
  'email-in-use': 'Bu e-posta ile kayıtlı bir hesap var. Giriş yapmayı dene.',
  'weak-password': 'Şifre en az 6 karakter olmalı.',
  'too-many-requests': 'Çok fazla deneme yapıldı. Birkaç dakika sonra tekrar dene.',
  'network': 'Bağlantı kurulamadı. İnternetini kontrol edip tekrar dene.',
  'permission': 'Bu işlem için yetkin yok. Çıkış yapıp tekrar giriş yapmayı dene.',
  'not-found': 'Kayıt bulunamadı.',
  'timeout': 'Sunucu yanıt vermedi. Firebase konsolunda Firestore veritabanının oluşturulduğundan emin ol.',
  'provider-disabled': 'Firebase konsolunda E-posta/Şifre girişi açık değil (Authentication > Sign-in method).',
  'bad-config': '.env dosyasındaki Firebase bilgileri hatalı görünüyor. Değerleri Firebase proje ayarlarından tekrar kopyala.',
  'no-database': 'Firestore veritabanı bulunamadı. Firebase konsolunda Firestore Database > Create database adımını tamamla.',
  'unknown': 'Beklenmeyen bir sorun oluştu. Tekrar dene.',
}

/** Tanınmayan hatalarda asıl kod da gösterilir; böylece sorun konsol açmadan anlaşılır. */
export const errorMessage = (error: unknown): string => {
  if (!(error instanceof BackendError)) return messages.unknown
  return error.code === 'unknown' ? `${messages.unknown} (${error.message})` : messages[error.code]
}

export const orderStatusLabels: Record<OrderStatus, string> = {
  preparing: 'Hazırlanıyor',
  shipped: 'Kargoya verildi',
  delivered: 'Teslim edildi',
  cancelled: 'İptal edildi',
}
