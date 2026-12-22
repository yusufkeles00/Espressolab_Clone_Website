<script setup lang="ts">
const props = defineProps<{ images: string[]; name: string }>()
const active = ref(0)
watch(() => props.images, () => { active.value = 0 })
</script>

<template>
  <div class="gallery">
    <div class="gallery__main">
      <slot name="overlay" />
      <BaseImage :src="images[active] ?? ''" :alt="name" eager />
    </div>
    <ul v-if="images.length > 1" class="gallery__thumbs">
      <li v-for="(image, index) in images" :key="image">
        <button type="button" :class="{ 'is-active': index === active }" :aria-label="`${index + 1}. görseli göster`" :aria-pressed="index === active" @click="active = index"><BaseImage :src="image" alt="" /></button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.gallery__main { position: relative; border: 1px solid var(--line); border-radius: 10px; overflow: hidden; }
.gallery__thumbs { display: flex; gap: 10px; margin-top: 15px; padding-left: 4px; }
.gallery__thumbs button { width: 73px; border: 1px solid var(--line); border-radius: 8px; overflow: hidden; }
.gallery__thumbs button.is-active { border-color: var(--red); }
</style>
