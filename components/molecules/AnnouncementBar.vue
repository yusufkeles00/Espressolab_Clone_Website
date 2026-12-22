<script setup lang="ts">
defineProps<{ message: string }>()
</script>

<template>
  <div class="announcement">
    <p class="announcement__track">
      <span>{{ message }}</span>
      <!-- Mobilde kesintisiz kayması için ikinci kopya; ekran okuyucu tekrar okumaz -->
      <span class="announcement__copy" aria-hidden="true">{{ message }}</span>
    </p>
  </div>
</template>

<style scoped>
.announcement { position: sticky; top: 0; z-index: 40; height: var(--announcement-h); background: var(--red); color: #fff; font-size: 12px; font-weight: 500; line-height: var(--announcement-h); overflow: hidden; }
.announcement__track { display: flex; width: max-content; animation: marquee 12s linear infinite; }
.announcement__track span { flex: none; min-width: 366px; padding-inline: 21px; white-space: nowrap; }
@keyframes marquee { to { transform: translateX(-50%); } }
@media (min-width: 768px) {
  .announcement { font-size: 14px; }
  .announcement__track { width: 100%; justify-content: center; animation: none; }
  .announcement__copy { display: none; }
}
</style>
