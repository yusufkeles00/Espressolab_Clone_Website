<script setup lang="ts">
defineProps<{ invalid: boolean }>()
const accepted = defineModel<boolean>({ required: true })
</script>

<template>
  <div class="consent">
    <BaseCheckbox v-model="accepted" name="consent"><NuxtLink to="/alisveris/kvkk" target="_blank">Kişisel Veri Aydınlatma Metni</NuxtLink>'ni okudum ve onaylıyorum.</BaseCheckbox>
    <p v-if="invalid" role="alert">Devam etmek için aydınlatma metnini onayla.</p>
  </div>
</template>

<style scoped>
.consent a { color: var(--red); text-decoration: underline; }
.consent p { margin-top: 6px; color: var(--red); font-size: 13px; }
</style>
