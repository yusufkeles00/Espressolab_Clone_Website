<script setup lang="ts">
import type { Suggestion } from '~/types'

const props = defineProps<{ suggestions: Suggestion[]; pending: boolean }>()
const emit = defineEmits<{ submit: [query: string]; select: [suggestion: Suggestion] }>()
const query = defineModel<string>({ required: true })

const inputId = useId()
const isFocused = ref(false)
const activeIndex = ref(-1)
const isOpen = computed(() => isFocused.value && query.value.trim().length >= 2 && (props.pending || props.suggestions.length > 0))
const typeLabels: Record<Suggestion['type'], string> = { product: 'Ürün', category: 'Kategori', brand: 'Marka' }

watch(() => props.suggestions, () => { activeIndex.value = -1 })

const choose = (suggestion: Suggestion): void => {
  isFocused.value = false
  emit('select', suggestion)
}
const move = (step: number): void => {
  const total = props.suggestions.length
  if (total) activeIndex.value = (activeIndex.value + step + total) % total
}
const onSubmit = (): void => {
  const active = props.suggestions[activeIndex.value]
  if (active) return choose(active)
  if (!query.value.trim()) return
  isFocused.value = false
  emit('submit', query.value.trim())
}
</script>

<template>
  <form class="search" role="search" @submit.prevent="onSubmit">
    <BaseIcon name="search" :size="19" class="search__icon" />
    <label :for="inputId" class="sr-only">Ürün ara</label>
    <input
      :id="inputId" v-model="query" class="search__input" type="search" placeholder="Ürün adı arayın" autocomplete="off"
      role="combobox" :aria-expanded="isOpen" :aria-controls="`${inputId}-list`" aria-autocomplete="list"
      :aria-activedescendant="activeIndex >= 0 ? `${inputId}-${activeIndex}` : undefined"
      @focus="isFocused = true" @input="isFocused = true" @blur="isFocused = false"
      @keydown.down.prevent="move(1)" @keydown.up.prevent="move(-1)" @keydown.esc="isFocused = false"
    >
    <!-- mousedown.prevent: tıklama tamamlanmadan alanın odağı kaybetmesini engeller -->
    <ul v-show="isOpen" :id="`${inputId}-list`" class="search__list" role="listbox" aria-label="Arama önerileri" @mousedown.prevent>
      <li v-if="pending && !suggestions.length" class="search__pending"><BaseSpinner :size="20" /></li>
      <li
        v-for="(suggestion, index) in suggestions" :id="`${inputId}-${index}`" :key="`${suggestion.type}-${suggestion.slug}`"
        class="search__option" :class="{ 'search__option--active': index === activeIndex }" role="option" :aria-selected="index === activeIndex"
        @click="choose(suggestion)"
      >
        <img v-if="suggestion.image" :src="suggestion.image" alt="" width="36" height="36">
        <BaseIcon v-else name="search" :size="18" />
        <span>{{ suggestion.label }}</span>
        <small>{{ typeLabels[suggestion.type] }}</small>
      </li>
    </ul>
  </form>
</template>

<style scoped>
.search { position: relative; width: 100%; }
.search__icon { position: absolute; left: 14px; top: 50%; color: var(--muted); transform: translateY(-50%); pointer-events: none; }
.search__input { width: 100%; height: 48px; padding: 0 16px 0 40px; border: 1px solid #d5d8dd; border-radius: 16px; background: #fff; font-size: 14px; }
.search__input::placeholder { color: var(--muted); }
.search__input:focus { outline: none; border-color: var(--red); box-shadow: 0 0 0 3px var(--red-soft); }
.search__list { position: absolute; z-index: 50; top: calc(100% + 6px); left: 0; right: 0; padding: 6px; border: 1px solid var(--line); border-radius: var(--radius); background: #fff; box-shadow: var(--shadow); }
.search__pending { display: grid; place-items: center; padding: 14px; }
.search__option { display: flex; align-items: center; gap: 12px; padding: 8px 10px; border-radius: 10px; font-size: 14px; cursor: pointer; }
.search__option > svg { width: 36px; color: var(--faint); }
.search__option small { margin-left: auto; color: var(--muted); font-size: 12px; }
.search__option:hover, .search__option--active { background: var(--surface-3); }
@media (min-width: 1024px) { .search__input { height: 56px; } }
</style>
