<script setup lang="ts">
withDefaults(defineProps<{ id?: string; name?: string; rows?: number; placeholder?: string; invalid?: boolean; describedby?: string }>(), { rows: 5 })
const model = defineModel<string>({ required: true })
</script>

<template>
  <textarea
    :id="id" v-model="model" class="textarea" :class="{ 'textarea--invalid': invalid }" :name="name" :rows="rows"
    :placeholder="placeholder" :aria-invalid="invalid || undefined" :aria-describedby="describedby"
  />
</template>

<style scoped>
.textarea {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #e4e7e9;
  border-radius: 16px;
  font-size: 14px;
  resize: vertical;
}
.textarea:focus { outline: none; border-color: var(--red); box-shadow: 0 0 0 3px var(--red-soft); }
.textarea--invalid { border-color: var(--red); }
</style>
