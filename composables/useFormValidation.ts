import type { ValidationRule } from '~/types'

/**
 * Metin alanlı formlar için istemci taraflı doğrulama.
 * Hata, kullanıcı alandan çıkınca görünür; düzeltirken anında kaybolur.
 */
export const useFormValidation = <K extends string>(
  initial: Record<K, string>,
  rules: Partial<Record<K, ValidationRule[]>>,
) => {
  const keys = Object.keys(initial) as K[]
  const values = reactive({ ...initial }) as Record<K, string>
  const touched = reactive(Object.fromEntries(keys.map((key) => [key, false]))) as Record<K, boolean>

  const check = (key: K): string | null => {
    for (const rule of rules[key] ?? []) {
      const message = rule(values[key])
      if (message) return message
    }
    return null
  }

  const errors = computed(() =>
    Object.fromEntries(keys.map((key) => [key, touched[key] ? check(key) : null])) as Record<K, string | null>)
  const isValid = computed(() => keys.every((key) => check(key) === null))

  const touch = (key: K): void => { touched[key] = true }

  /** Tüm alanları kontrol eder ve ilk hatalı alana odaklanır. */
  const validate = (): boolean => {
    keys.forEach(touch)
    const firstInvalid = keys.find((key) => check(key) !== null)
    if (firstInvalid && import.meta.client) {
      void nextTick(() => document.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus())
    }
    return firstInvalid === undefined
  }

  const reset = (): void => keys.forEach((key) => {
    values[key] = initial[key]
    touched[key] = false
  })

  return { values, errors, isValid, touch, validate, reset }
}
