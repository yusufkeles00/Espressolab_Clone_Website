<script setup lang="ts">
import type { ApiResponse, CategoryDetail, Crumb } from '~/types'

definePageMeta({ layout: 'shop' })
const slug = useRouteParam('slug')
const api = useApi()
await useCatalog()
const { data: category } = await usePageData(() => `category:${slug.value}`, async () => (await api.get<ApiResponse<CategoryDetail>>(`/categories/${slug.value}`)).data)
const { query, update, clear, result, pending, error, refresh } = await useProducts(() => ({ category: slug.value }))

const parent = computed(() => category.value?.parent)
const guide = computed(() => guides[parent.value?.slug ?? slug.value])
const crumbs = computed<Crumb[]>(() => [
  { label: 'Ana Sayfa', to: '/' },
  { label: 'Alışveriş', to: '/alisveris' },
  ...(parent.value ? [{ label: parent.value.name, to: categoryPath(parent.value.slug) }] : []),
  { label: category.value?.name ?? 'Kategori' },
])
usePageSeo(() => ({ title: category.value?.name ?? 'Kategori', description: category.value?.description ?? 'Kategori ürünleri', image: category.value?.image }))
</script>

<template>
  <div class="container shop-page shop-page--nav">
    <CategoryNav :active="parent?.slug ?? slug" />
    <BreadcrumbNav separator="›" :items="crumbs" />
    <ProductListing :title="category?.name ?? 'Kategori'" :subcategories="category?.children" :result="result" :query="query" :pending="pending" :failed="!!error" @update="update" @clear="clear" @retry="refresh()" />
    <CollapsibleText v-if="guide" :sections="guide" />
  </div>
</template>
