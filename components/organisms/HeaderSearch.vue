<script setup lang="ts">
import type { ApiResponse, Suggestion } from '~/types'

/** Arama çubuğunu öneri uç noktasına ve arama sayfasına bağlar. */
const api = useApi()
const route = useRoute()
const query = ref(typeof route.query.q === 'string' ? route.query.q : '')
const suggestions = ref<Suggestion[]>([])
const pending = ref(false)
const debounced = useDebounce(query, 250)

watch(debounced, async (value) => {
  const term = value.trim()
  if (term.length < 2) {
    suggestions.value = []
    return
  }
  pending.value = true
  try {
    const { data } = await api.get<ApiResponse<Suggestion[]>>('/search/suggestions', { q: term })
    // Yavaş gelen eski cevap, yeni yazılan aramanın önerilerini ezmesin.
    if (term === query.value.trim()) suggestions.value = data
  } catch {
    suggestions.value = []
  } finally {
    pending.value = false
  }
})

const pathOf: Record<Suggestion['type'], (slug: string) => string> = { product: productPath, category: categoryPath, brand: brandPath }
const goToResults = (q: string): void => { void navigateTo({ path: '/alisveris/ara', query: { q } }) }
const goToSuggestion = (item: Suggestion): void => {
  query.value = ''
  void navigateTo(pathOf[item.type](item.slug))
}
</script>

<template>
  <SearchBar v-model="query" :suggestions="suggestions" :pending="pending" @submit="goToResults" @select="goToSuggestion" />
</template>
