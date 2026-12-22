export type ToastKind = 'success' | 'error' | 'info'

export interface Toast {
  id: number
  kind: ToastKind
  message: string
  action?: { label: string; to: string }
}

export type OverlayName = 'mini-cart' | 'mobile-menu' | 'filters' | 'quick-view' | 'login'

export interface Crumb {
  label: string
  to?: string
}

export interface NavLink {
  label: string
  to: string
}

export type ValidationRule = (value: string) => string | null
