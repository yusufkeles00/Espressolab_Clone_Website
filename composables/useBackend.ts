import type { Backend } from '~/services/backend'

/** Kullanıcıya özel veri yalnızca tarayıcıda okunur; bu yüzden çağrı istemci kodunda yapılmalı. */
export const useBackend = (): Backend => {
  const backend = useNuxtApp().$backend
  if (!backend) throw new Error('useBackend yalnızca tarayıcıda kullanılabilir.')
  return backend
}
