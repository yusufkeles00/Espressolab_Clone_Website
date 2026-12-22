import type { OverlayName, Toast } from '~/types'

/** Arayüz durumu: aynı anda tek bir modal/çekmece açık olabilir. */
export const useUiStore = defineStore('ui', () => {
  const overlay = ref<OverlayName | null>(null)
  const quickViewSlug = ref<string | null>(null)
  const toasts = ref<Toast[]>([])
  let nextToastId = 1

  const open = (name: OverlayName): void => { overlay.value = name }
  const close = (): void => { overlay.value = null }
  const openQuickView = (slug: string): void => {
    quickViewSlug.value = slug
    open('quick-view')
  }

  const dismissToast = (id: number): void => { toasts.value = toasts.value.filter((toast) => toast.id !== id) }
  const pushToast = (toast: Omit<Toast, 'id'>): void => {
    const id = nextToastId++
    toasts.value = [...toasts.value.slice(-2), { ...toast, id }]
    setTimeout(() => dismissToast(id), 4000)
  }

  return { overlay, quickViewSlug, toasts, open, close, openQuickView, pushToast, dismissToast }
})
