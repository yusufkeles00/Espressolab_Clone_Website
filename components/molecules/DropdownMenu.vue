<script setup lang="ts">
/** Sıralama gibi tek seçimli açılır menü */
defineProps<{ label: string; options: { value: string; label: string }[]; chevron?: boolean }>()
const model = defineModel<string>({ required: true })
const isOpen = ref(false)
const root = useTemplateRef<HTMLElement>('root')

const pick = (value: string): void => {
  model.value = value
  isOpen.value = false
}
const onFocusOut = (event: FocusEvent): void => {
  if (!root.value?.contains(event.relatedTarget as Node | null)) isOpen.value = false
}
</script>

<template>
  <div ref="root" class="dropdown" @focusout="onFocusOut" @keydown.esc="isOpen = false">
    <button type="button" class="dropdown__trigger" aria-haspopup="menu" :aria-expanded="isOpen" @click="isOpen = !isOpen">
      <slot name="icon" /><span>{{ label }}</span><BaseIcon v-if="chevron" name="chevron-down" :size="14" />
    </button>
    <ul v-if="isOpen" class="dropdown__menu" role="menu">
      <li v-for="option in options" :key="option.value" role="none">
        <button type="button" role="menuitemradio" :aria-checked="option.value === model" @click="pick(option.value)">
          {{ option.label }}<BaseIcon v-if="option.value === model" name="check" :size="16" />
        </button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.dropdown { position: relative; }
.dropdown__trigger { display: inline-flex; align-items: center; gap: 10px; min-height: 39px; padding: 8px 14px; border: 1px solid #d1d5dc; border-radius: 10px; color: var(--slate); font-size: 14px; }
.dropdown__trigger:hover, .dropdown__trigger[aria-expanded='true'] { background: #f3f4f6; }
.dropdown__menu { position: absolute; z-index: 20; right: 0; top: calc(100% + 6px); min-width: 190px; padding: 4px; border: 1px solid var(--line); border-radius: var(--radius); background: #fff; box-shadow: var(--shadow); }
.dropdown__menu button { display: flex; align-items: center; justify-content: space-between; width: 100%; padding: 8px 12px; border-radius: 8px; font-size: 14px; text-align: left; }
.dropdown__menu button:hover { background: var(--surface-3); }
.dropdown__menu [aria-checked='true'] { color: var(--red); font-weight: 600; }
</style>
