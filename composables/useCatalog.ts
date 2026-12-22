/** Kategori menüsünü sunucuda bir kez yükler; istemciye hazır gider. */
export const useCatalog = async () => {
  const catalog = useCatalogStore()
  await callOnce('catalog', () => catalog.load())
  return catalog
}
