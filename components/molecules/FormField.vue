<script setup lang="ts">
const props = withDefaults(defineProps<{
  name: string
  label: string
  error?: string | null
  hint?: string
  type?: 'text' | 'email' | 'password' | 'tel'
  as?: 'input' | 'textarea' | 'select'
  options?: { value: string; label: string }[]
  placeholder?: string
  autocomplete?: string
  inputmode?: 'text' | 'numeric' | 'tel' | 'email'
  maxlength?: number
  optional?: boolean
  /** Etiket görünmez, alanın içinde yer tutucu olarak yazılır (kurumsal formlar) */
  bare?: boolean
}>(), { error: null, type: 'text', as: 'input', options: () => [] })
const model = defineModel<string>({ required: true })
defineEmits<{ blur: [] }>()
const id = useId()
const hintText = computed(() => props.placeholder ?? (props.bare ? `${props.label}${props.optional ? '' : '*'}` : undefined))
</script>

<template>
  <div class="field" @focusout="$emit('blur')">
    <label :for="id" class="field__label" :class="{ 'sr-only': bare }">{{ label }} <span v-if="optional">(isteğe bağlı)</span></label>
    <BaseSelect v-if="as === 'select'" :id="id" v-model="model" :name="name" :options="options" :placeholder="hintText ?? 'Seçiniz'" :invalid="!!error" />
    <BaseTextarea v-else-if="as === 'textarea'" :id="id" v-model="model" :name="name" :placeholder="hintText" :invalid="!!error" :describedby="`${id}-note`" />
    <BaseInput
      v-else :id="id" v-model="model" :name="name" :type="type" :placeholder="hintText" :autocomplete="autocomplete"
      :inputmode="inputmode" :maxlength="maxlength" :invalid="!!error" :describedby="`${id}-note`"
    />
    <p v-if="error || hint" :id="`${id}-note`" class="field__note" :class="{ 'field__note--error': error }" :role="error ? 'alert' : undefined">{{ error ?? hint }}</p>
  </div>
</template>

<style scoped>
.field { display: flex; flex-direction: column; gap: 6px; }
.field__label { font-size: 13px; font-weight: 600; }
.field__label span { color: var(--muted); font-weight: 400; }
.field__note { color: var(--muted); font-size: 13px; }
.field__note--error { color: var(--red); }
</style>
