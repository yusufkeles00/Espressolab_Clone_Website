<script setup lang="ts">
withDefaults(defineProps<{
  id?: string
  name?: string
  type?: 'text' | 'email' | 'password' | 'tel' | 'search' | 'number'
  placeholder?: string
  autocomplete?: string
  inputmode?: 'text' | 'numeric' | 'tel' | 'email'
  maxlength?: number
  invalid?: boolean
  describedby?: string
}>(), { type: 'text' })
const model = defineModel<string>({ required: true })
</script>

<template>
  <input
    :id="id" v-model="model" class="input" :class="{ 'input--invalid': invalid }" :name="name" :type="type"
    :placeholder="placeholder" :autocomplete="autocomplete" :inputmode="inputmode" :maxlength="maxlength"
    :aria-invalid="invalid || undefined" :aria-describedby="describedby"
  >
</template>

<style scoped>
.input {
  width: 100%;
  min-height: 48px;
  padding: 10px 16px;
  border: 1px solid #e4e7e9;
  border-radius: 16px;
  background: #fff;
  font-size: 14px;
}
.input::placeholder { color: var(--muted); }
.input:focus { outline: none; border-color: var(--red); box-shadow: 0 0 0 3px var(--red-soft); }
.input--invalid { border-color: var(--red); }
</style>
