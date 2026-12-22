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
