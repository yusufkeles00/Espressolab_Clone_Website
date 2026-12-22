<template>
  <div class="card-skeleton">
    <BaseSkeleton height="150px" radius="12px" />
    <BaseSkeleton width="80%" />
    <BaseSkeleton width="45%" height="20px" />
    <BaseSkeleton height="38px" radius="19px" />
  </div>
</template>

<style scoped>
.card-skeleton { display: flex; flex-direction: column; align-items: center; gap: 14px; padding: 16px; border: 1px solid var(--line-soft); border-radius: var(--radius-lg); }
</style>
