<script setup lang="ts">
type Variant = 'primary' | 'outline' | 'dark-outline' | 'plain'

const props = withDefaults(defineProps<{
  variant?: Variant
  size?: 'sm' | 'md' | 'lg'
  type?: 'button' | 'submit'
  /** Verilirse düğme yerine bağlantı çizilir */
  to?: string
  block?: boolean
  disabled?: boolean
  loading?: boolean
}>(), { variant: 'primary', size: 'md', type: 'button', to: undefined })

const classes = computed(() => ['button', `button--${props.variant}`, `button--${props.size}`, { 'button--block': props.block }])
</script>

<template>
  <NuxtLink v-if="to" :to="to" :class="classes"><slot /></NuxtLink>
  <button v-else :type="type" :class="classes" :disabled="disabled || loading" :aria-busy="loading || undefined">
    <slot />
  </button>
</template>

<style scoped>
.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 1px solid transparent;
  border-radius: var(--radius-full);
  font-weight: 600;
  text-align: center;
  white-space: nowrap;
  transition: background 0.2s, color 0.2s, border-color 0.2s;
}
.button--sm { min-height: 38px; padding: 8px 20px; font-size: 14px; }
.button--md { min-height: 38px; padding: 8px 20px; font-size: 14px; }
.button--lg { min-height: 48px; padding: 11px 32px; font-size: 16px; }
.button--block { width: 100%; }

.button--primary { background: var(--red); color: #fff; }
.button--primary:hover { background: var(--red-dark); }
.button--outline { border-color: var(--red); color: var(--red); background: #fff; }
.button--outline:hover { background: var(--red); color: #fff; }
.button--dark-outline { border-color: #000; color: var(--ink); background: transparent; font-weight: 400; }
.button--dark-outline:hover { background: #000; color: #fff; }
.button--plain { color: var(--red); padding-inline: 4px; }
.button--plain:hover { text-decoration: underline; text-underline-offset: 4px; }

.button:disabled { opacity: 0.45; cursor: not-allowed; }
</style>
