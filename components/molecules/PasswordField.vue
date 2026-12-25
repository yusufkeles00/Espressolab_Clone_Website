<script setup lang="ts">
/** Şifre alanı: gözle göster/gizle düğmesi. FormField ile aynı görünüm ve hata satırı. */
withDefaults(defineProps<{ name: string; label: string; error?: string | null; autocomplete: 'current-password' | 'new-password'; hint?: string }>(), { error: null, hint: undefined })
const model = defineModel<string>({ required: true })
defineEmits<{ blur: [] }>()
const isVisible = ref(false)
const id = useId()
</script>

<template>
  <div class="field" @focusout="$emit('blur')">
    <label :for="id" class="field__label">{{ label }}</label>
    <div class="password">
      <BaseInput :id="id" v-model="model" :name="name" :type="isVisible ? 'text' : 'password'" :autocomplete="autocomplete" :invalid="!!error" :describedby="`${id}-note`" />
      <button type="button" class="password__toggle" :aria-pressed="isVisible" :aria-label="isVisible ? 'Şifreyi gizle' : 'Şifreyi göster'" @click="isVisible = !isVisible"><BaseIcon name="eye" :size="20" /></button>
    </div>
    <p v-if="error || hint" :id="`${id}-note`" class="field__note" :class="{ 'field__note--error': error }" :role="error ? 'alert' : undefined">{{ error ?? hint }}</p>
  </div>
</template>

<style scoped>
.field { display: flex; flex-direction: column; gap: 6px; }
.field__label { font-size: 13px; font-weight: 600; }
.field__note { color: var(--muted); font-size: 13px; }
.field__note--error { color: var(--red); }
.password { position: relative; }
.password :deep(input) { padding-right: 48px; }
.password__toggle { position: absolute; top: 50%; right: 8px; display: grid; place-items: center; width: 36px; height: 36px; color: var(--muted); transform: translateY(-50%); }
.password__toggle[aria-pressed='true'], .password__toggle:hover { color: var(--red); }
</style>
