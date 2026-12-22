<script setup lang="ts">
/** Listeleme ve ürün sayfalarının üstündeki hap biçimli kategori menüsü */
defineProps<{ active?: string }>()
const catalog = useCatalogStore()
</script>

<template>
  <nav class="category-nav" aria-label="Kategoriler">
    <ul>
      <li><NuxtLink to="/alisveris/urunler" :class="{ 'is-active': !active }">Tümü</NuxtLink></li>
      <li v-for="category in catalog.categories" :key="category.slug">
        <NuxtLink :to="categoryPath(category.slug)" :class="{ 'is-active': active === category.slug }">{{ category.name }}</NuxtLink>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.category-nav ul { display: flex; width: fit-content; max-width: 100%; gap: 24px; padding: 8px 16px; border-radius: 30px; background: #f8f8f8; overflow-x: auto; scrollbar-width: none; }
.category-nav a { display: block; padding: 8px 16px; border-radius: 40px; color: #8a8a8a; font-size: 14px; font-weight: 500; line-height: 21px; white-space: nowrap; }
.category-nav a:hover { background: #e6e6e6; }
.category-nav a.is-active { background: var(--red); color: #fff; font-weight: 600; }
@media (min-width: 1024px) { .category-nav { margin-left: 8px; } }
</style>
