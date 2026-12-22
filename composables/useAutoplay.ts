/**
 * Kaydırmalı alanların kendi kendine ilerlemesi.
 * Fare veya odak alandayken durur; hareket azaltma tercihi açıksa hiç başlamaz.
 */
export const useAutoplay = (advance: () => void, delay: number) => {
  const isPaused = ref(false)
  let timer: ReturnType<typeof setInterval> | undefined

  onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    timer = setInterval(() => { if (!isPaused.value) advance() }, delay)
  })
  onBeforeUnmount(() => clearInterval(timer))

  const pause = (): void => { isPaused.value = true }
  const resume = (): void => { isPaused.value = false }
  /** v-on="handlers" ile bağlanır */
  return { mouseenter: pause, mouseleave: resume, focusin: pause, focusout: resume }
}
