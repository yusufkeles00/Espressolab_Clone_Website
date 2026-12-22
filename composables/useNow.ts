/**
 * Tarayıcı saati. Sunucuda ve ilk çizimde null döner; böylece "şu an açık" gibi
 * bilgiler hidrasyon uyuşmazlığına yol açmaz.
 */
export const useNow = () => {
  const now = ref<Date | null>(null)
  let timer: ReturnType<typeof setInterval> | undefined
  onMounted(() => {
    now.value = new Date()
    timer = setInterval(() => { now.value = new Date() }, 60_000)
  })
  onBeforeUnmount(() => clearInterval(timer))
  return now
}
