<script setup lang="ts">
const ui = useUiStore()
</script>

<template>
  <TransitionGroup name="toast" tag="div" class="toast-stack">
    <ToastMessage v-for="toast in ui.toasts" :key="toast.id" :toast="toast" @dismiss="ui.dismissToast(toast.id)" />
  </TransitionGroup>
</template>

<style scoped>
.toast-stack { position: fixed; z-index: 90; right: 16px; bottom: 16px; left: 16px; display: flex; flex-direction: column; gap: 10px; pointer-events: none; }
.toast-stack > * { pointer-events: auto; }
.toast-enter-active, .toast-leave-active { transition: opacity 0.25s, transform 0.25s; }
.toast-enter-from, .toast-leave-to { opacity: 0; transform: translateY(12px); }
@media (min-width: 768px) { .toast-stack { left: auto; width: 360px; } }
</style>
