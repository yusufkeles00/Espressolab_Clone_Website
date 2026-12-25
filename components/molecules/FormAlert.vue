<script setup lang="ts">
/** Formun üstünde görünen genel mesaj (hatalı giriş, başarılı gönderim) */
withDefaults(defineProps<{ kind?: 'error' | 'success' | 'info' }>(), { kind: 'error' })
</script>

<template>
  <div class="alert" :class="`alert--${kind}`" :role="kind === 'error' ? 'alert' : 'status'">
    <BaseIcon :name="kind === 'success' ? 'check' : kind === 'info' ? 'info' : 'alert'" :size="20" />
    <div><slot /></div>
  </div>
</template>

<style scoped>
.alert { display: flex; gap: 10px; padding: 12px 14px; border-radius: 10px; font-size: 14px; line-height: 1.5; }
.alert svg { flex: none; margin-top: 1px; }
.alert--error { background: var(--red-soft); color: var(--red); }
.alert--success { background: #dcfce7; color: #01622f; }
.alert--info { background: #eff6ff; color: #1e3a8a; }
</style>
