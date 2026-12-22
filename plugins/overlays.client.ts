/** Sayfa değişince açık modal ve çekmeceleri kapatır. */
export default defineNuxtPlugin(() => {
  const ui = useUiStore()
  useRouter().afterEach((to, from) => {
    if (to.path !== from.path) ui.close()
  })
})
