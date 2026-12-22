<script setup lang="ts">
import type { Toast } from '~/types'
import type { IconName } from '~/utils/icons'

defineProps<{ toast: Toast }>()
defineEmits<{ dismiss: [] }>()
const iconOf: Record<Toast['kind'], IconName> = { success: 'check', error: 'alert', info: 'info' }
</script>

<template>
  <div class="toast" :class="`toast--${toast.kind}`" :role="toast.kind === 'error' ? 'alert' : 'status'">
    <BaseIcon :name="iconOf[toast.kind]" :size="20" />
    <p>{{ toast.message }}</p>
    <NuxtLink v-if="toast.action" :to="toast.action.to">{{ toast.action.label }}</NuxtLink>
    <button type="button" aria-label="Bildirimi kapat" @click="$emit('dismiss')"><BaseIcon name="close" :size="16" /></button>
  </div>
</template>

<style scoped>
.toast { display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 12px; background: var(--ink-2); color: #fff; box-shadow: var(--shadow); font-size: 14px; }
.toast p { flex: 1; }
.toast a { font-weight: 600; text-decoration: underline; }
.toast--success > svg { color: #6fe39a; }
.toast--error { background: var(--red-dark); }
</style>
