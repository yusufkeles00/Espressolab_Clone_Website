<script setup lang="ts">
const props = defineProps<{ page: number; totalPages: number }>()
defineEmits<{ change: [page: number] }>()

/** İlk, son ve geçerli sayfanın komşuları; aralar "…" ile kısalır (null). */
const pages = computed<(number | null)[]>(() => {
  const visible = Array.from({ length: props.totalPages }, (_, i) => i + 1)
    .filter((n) => n === 1 || n === props.totalPages || Math.abs(n - props.page) <= 1)
  return visible.flatMap((n, i) => (i > 0 && n - (visible[i - 1] ?? n) > 1 ? [null, n] : [n]))
})
</script>

<template>
  <nav v-if="totalPages > 1" class="pagination" aria-label="Sayfalar">
    <button type="button" aria-label="Önceki sayfa" :disabled="page === 1" @click="$emit('change', page - 1)"><BaseIcon name="chevron-left" :size="18" /></button>
    <template v-for="(item, index) in pages" :key="index">
      <span v-if="item === null">…</span>
      <button v-else type="button" :class="{ 'is-active': item === page }" :aria-current="item === page ? 'page' : undefined" :aria-label="`Sayfa ${item}`" @click="$emit('change', item)">{{ item }}</button>
    </template>
    <button type="button" aria-label="Sonraki sayfa" :disabled="page === totalPages" @click="$emit('change', page + 1)"><BaseIcon name="chevron-right" :size="18" /></button>
  </nav>
</template>

<style scoped>
.pagination { display: flex; align-items: center; justify-content: center; gap: 6px; margin-top: 36px; }
.pagination button { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; font-size: 14px; font-weight: 600; }
.pagination button:hover:not(:disabled) { background: var(--surface-3); }
.pagination button.is-active { background: var(--red); color: #fff; }
.pagination button:disabled { color: var(--faint); cursor: not-allowed; }
</style>
