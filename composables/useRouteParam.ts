/** Dinamik rota parametresini tek metin olarak verir. */
export const useRouteParam = (name: string) => {
  const route = useRoute()
  return computed<string>(() => {
    const value = (route.params as Record<string, string | string[] | undefined>)[name]
    return (Array.isArray(value) ? value[0] : value) ?? ''
  })
}
