<script setup lang="ts">
/** Modal ve çekmecelerin ortak kabuğu. Odak kilidi ve Esc tuşu yerel <dialog> öğesinden gelir. */
const props = withDefaults(defineProps<{ open: boolean; title: string; side?: 'center' | 'left' | 'right'; hideTitle?: boolean }>(), { side: 'center' })
const emit = defineEmits<{ close: [] }>()

const dialog = useTemplateRef<HTMLDialogElement>('dialog')

const sync = (): void => {
  const element = dialog.value
  if (!element || element.open === props.open) return
  if (props.open) element.showModal()
  else element.close()
}
watch(() => props.open, () => nextTick(sync))
onMounted(sync)

const onBackdropClick = (event: MouseEvent): void => {
  if (event.target === dialog.value) emit('close')
}
</script>

<template>
  <dialog ref="dialog" class="dialog" :class="`dialog--${side}`" :aria-label="title" @close="emit('close')" @click="onBackdropClick">
    <div v-if="open" class="dialog__panel">
      <header class="dialog__header">
        <BaseHeading :level="2" size="sm" :class="{ 'sr-only': hideTitle }">{{ title }}</BaseHeading>
        <button type="button" class="dialog__close" aria-label="Kapat" @click="emit('close')"><BaseIcon name="close" /></button>
      </header>
      <div class="dialog__body"><slot /></div>
      <footer v-if="$slots.footer" class="dialog__footer"><slot name="footer" /></footer>
    </div>
  </dialog>
</template>

<style scoped>
.dialog { padding: 0; border: 0; background: #fff; color: inherit; max-width: none; max-height: none; box-shadow: var(--shadow); }
.dialog::backdrop { background: rgb(0 0 0 / 45%); animation: fade 0.2s; }

.dialog--center { width: min(920px, calc(100vw - 32px)); max-height: calc(100dvh - 48px); border-radius: var(--radius-lg); }
.dialog--center[open] { animation: rise 0.25s var(--ease); }
.dialog--left, .dialog--right { width: min(420px, 90vw); height: 100dvh; margin-block: 0; }
.dialog--right { margin-inline: auto 0; }
.dialog--left { margin-inline: 0 auto; }
.dialog--right[open] { animation: from-right 0.28s var(--ease); }
.dialog--left[open] { animation: from-left 0.28s var(--ease); }

.dialog__panel { display: flex; flex-direction: column; max-height: inherit; }
.dialog--left .dialog__panel, .dialog--right .dialog__panel { height: 100%; }
.dialog__header { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 18px 20px; border-bottom: 1px solid var(--line-soft); }
.dialog__close { display: grid; place-items: center; width: 40px; height: 40px; margin: -4px -8px -4px auto; border-radius: 50%; }
.dialog__close:hover { background: var(--surface-3); }
.dialog__body { flex: 1; min-height: 0; padding: 20px; overflow-y: auto; }
.dialog__footer { padding: 16px 20px 20px; border-top: 1px solid var(--line-soft); }

@keyframes fade { from { opacity: 0; } }
@keyframes rise { from { opacity: 0; transform: translateY(16px); } }
@keyframes from-right { from { transform: translateX(100%); } }
@keyframes from-left { from { transform: translateX(-100%); } }
</style>

<style>
body:has(dialog[open]) { overflow: hidden; }
</style>
