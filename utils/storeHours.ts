import type { StoreHours } from '~/types'

export const weekDays = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'] as const

export interface StoreStatus {
  isOpen: boolean
  /** Pazartesi = 0 */
  dayIndex: number
  hours: StoreHours
}

const toMinutes = (time: string): number => {
  const [hour = 0, minute = 0] = time.split(':').map(Number)
  return hour * 60 + minute
}

/** Gece yarısından sonra kapanan mağazalar için dünün kapanışı da kontrol edilir. */
export const storeStatus = (week: StoreHours[], now: Date): StoreStatus | null => {
  const dayIndex = (now.getDay() + 6) % 7
  const hours = week[dayIndex]
  const yesterday = week[(dayIndex + 6) % 7]
  if (!hours || !yesterday) return null

  const minutes = now.getHours() * 60 + now.getMinutes()
  const opens = toMinutes(hours.opens)
  const closes = toMinutes(hours.closes)
  const crossesMidnight = closes <= opens
  const openToday = minutes >= opens && (crossesMidnight || minutes < closes)
  const openSinceYesterday = toMinutes(yesterday.closes) <= toMinutes(yesterday.opens) && minutes < toMinutes(yesterday.closes)
  return { isOpen: openToday || openSinceYesterday, dayIndex, hours }
}
