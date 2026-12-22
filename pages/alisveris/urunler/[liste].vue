<script setup lang="ts">
import type { ProductQuery } from '~/types'

interface ProductCollection {
  title: string
  description: string
  query: ProductQuery
}

/** Hazır listeler: /alisveris/urunler/cok-satanlar ve /alisveris/urunler/yeni-urunler */
const collections: Record<string, ProductCollection> = {
  'cok-satanlar': { title: 'Çok Satanlar', description: 'En çok tercih edilen ürünler.', query: { badge: 'bestseller' } },
  'yeni-urunler': { title: 'Yeni Ürünler', description: 'Mağazaya yeni eklenen ürünler.', query: { badge: 'new' } },
}

definePageMeta({ layout: 'shop' })
const collection = collections[useRouteParam('liste').value]
if (!collection) throw createError({ statusCode: 404, statusMessage: 'Sayfa bulunamadı', fatal: true })

const { query, update, clear, result, pending, error, refresh } = await useProducts(() => collection.query)
usePageSeo(() => ({ title: collection.title, description: collection.description }))
</script>

<template>
  <div class="container shop-page">
    <BreadcrumbNav separator="›" :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Alışveriş', to: '/alisveris' }, { label: 'Ürünler', to: '/alisveris/urunler' }, { label: collection?.title ?? '' }]" />
    <ProductListing :title="collection?.title ?? ''" :result="result" :query="query" :pending="pending" :failed="!!error" @update="update" @clear="clear" @retry="refresh()" />
  </div>
</template>
