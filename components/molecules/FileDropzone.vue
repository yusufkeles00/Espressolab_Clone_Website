<script setup lang="ts">
/** Dosya yalnızca tarayıcıda kontrol edilir; hiçbir yere yüklenmez. */
const props = defineProps<{ label: string; extensions: string[]; maxMb: number }>()
const file = defineModel<File | null>({ required: true })
const error = ref('')
const isOver = ref(false)

const accept = (candidate: File | undefined): void => {
  isOver.value = false
  if (!candidate) return
  const isAllowed = props.extensions.some((extension) => candidate.name.toLowerCase().endsWith(extension))
  if (!isAllowed) error.value = `Yalnızca ${props.extensions.join(' veya ')} dosyası seçebilirsin.`
  else if (candidate.size > props.maxMb * 1024 * 1024) error.value = `Dosya en fazla ${props.maxMb} MB olabilir.`
  else {
    error.value = ''
    file.value = candidate
  }
}
const onChange = (event: Event): void => { if (event.target instanceof HTMLInputElement) accept(event.target.files?.[0]) }
</script>

<template>
  <div>
    <label class="dropzone" :class="{ 'is-over': isOver }" @dragover.prevent="isOver = true" @dragleave="isOver = false" @drop.prevent="accept($event.dataTransfer?.files[0])">
      <input type="file" class="sr-only" :accept="extensions.join(',')" @change="onChange">
      <BaseIcon name="upload" :size="22" />
      <span>{{ file ? file.name : label }}</span>
      <slot />
    </label>
    <p v-if="error" class="dropzone__error" role="alert">{{ error }}</p>
  </div>
</template>

<style scoped>
.dropzone { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; min-height: 103px; padding: 12px; border: 1px dashed #c7ccd3; border-radius: 10px; color: #4a5565; font-size: 14px; text-align: center; cursor: pointer; }
.dropzone:hover, .dropzone.is-over, .dropzone:focus-within { border-color: var(--red); color: var(--red); }
.dropzone__error { margin-top: 6px; color: var(--red); font-size: 13px; }
</style>
