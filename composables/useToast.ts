import type { Toast } from '~/types'

export const useToast = () => {
  const ui = useUiStore()
  const show = (kind: Toast['kind']) => (message: string, action?: Toast['action']): void => ui.pushToast({ kind, message, action })
  return { success: show('success'), error: show('error'), info: show('info') }
}
