const priceFormat = new Intl.NumberFormat('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

export const formatPrice = (value: number): string => `₺${priceFormat.format(value)}`

// Saat dilimi sabit: sunucu ile tarayıcı farklı dilimdeyse hidrasyon uyuşmazlığı oluşurdu.
const dateFormat = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Istanbul' })
const timeFormat = new Intl.DateTimeFormat('tr-TR', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Istanbul' })

export const formatDate = (iso: string): string => dateFormat.format(new Date(iso))
export const formatTime = (iso: string): string => timeFormat.format(new Date(iso))
