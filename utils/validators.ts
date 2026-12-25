import type { ValidationRule } from '~/types'

export const required = (label: string): ValidationRule => (v) => (v.trim() ? null : `${label} zorunlu.`)

export const minLength = (min: number, label: string): ValidationRule => (v) =>
  v.trim().length >= min ? null : `${label} en az ${min} karakter olmalı.`

export const email: ValidationRule = (v) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? null : 'Geçerli bir e-posta yaz. Örnek: ad@ornek.com'

export const phoneTr: ValidationRule = (v) =>
  /^0?5\d{9}$/.test(v.replace(/[\s()-]/g, '')) ? null : 'Telefonu 05XX XXX XX XX biçiminde yaz.'

/** Boş bırakılabilen alanlar için: değer varsa kurala uymalı. */
export const optional = (rule: ValidationRule): ValidationRule => (v) => (v.trim() ? rule(v) : null)

/** Şifre tekrarı gibi iki alanın eşleşmesi gereken durumlar */
export const sameAs = (other: () => string, message: string): ValidationRule => (v) => (v === other() ? null : message)

const digits = (v: string): string => v.replace(/\D/g, '')

/** Kart numarası: 16 hane ve Luhn kontrolü. Numara hiçbir yere kaydedilmez. */
export const cardNumber: ValidationRule = (v) => {
  const value = digits(v)
  if (value.length !== 16) return 'Kart numarası 16 haneli olmalı.'
  const sum = [...value].reverse().reduce((total, char, index) => {
    const n = Number(char) * (index % 2 ? 2 : 1)
    return total + (n > 9 ? n - 9 : n)
  }, 0)
  return sum % 10 === 0 ? null : 'Kart numarası geçersiz. Test için 4242 4242 4242 4242 kullanabilirsin.'
}

export const cardExpiry = (now: Date): ValidationRule => (v) => {
  const match = /^(\d{2})\s*\/\s*(\d{2})$/.exec(v.trim())
  if (!match) return 'Son kullanma tarihini AA/YY biçiminde yaz.'
  const month = Number(match[1])
  const year = 2000 + Number(match[2])
  if (month < 1 || month > 12) return 'Ay 01 ile 12 arasında olmalı.'
  const lastDay = new Date(year, month, 1)
  return lastDay > now ? null : 'Kartın süresi dolmuş görünüyor.'
}

export const cardCvc: ValidationRule = (v) => (/^\d{3,4}$/.test(v.trim()) ? null : 'Güvenlik kodu 3 haneli olmalı.')
