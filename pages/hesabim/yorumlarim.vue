<script setup lang="ts">
import type { Review } from '~/types'

definePageMeta({ layout: 'account', middleware: 'auth' })
const auth = useAuthStore()
const toast = useToast()
const { data: reviews, status, error, refresh } = useAsyncData('my-reviews', () => useBackend().listUserReviews(auth.user?.uid ?? ''), { server: false, default: () => [] as Review[] })
const deleting = ref<Review | null>(null)
const confirmDelete = async (): Promise<void> => {
  const target = deleting.value
  deleting.value = null
  if (!target) return
  try {
    await useBackend().deleteReview(target.id)
    reviews.value = reviews.value.filter((review) => review.id !== target.id)
    toast.info('Yorumun silindi.')
  } catch (failure) {
    toast.error(errorMessage(failure))
  }
}
usePageSeo(() => ({ title: 'Yorumlarım', description: 'Ürünlere yazdığın yorumlar' }))
</script>

<template>
  <div>
    <div class="panel-head"><h1>Yorumlarım</h1></div>
    <div v-if="status === 'pending'" class="my-reviews"><BaseSkeleton v-for="n in 2" :key="n" height="96px" radius="10px" /></div>
    <StatusMessage v-else-if="error" icon="alert" title="Yorumların yüklenemedi" :text="errorMessage(error)" action-label="Yeniden dene" @action="refresh()" />
    <StatusMessage v-else-if="!reviews.length" icon="star" title="Henüz yorum yazmadın" text="Aldığın ürünlerin sayfasındaki Değerlendirmeler bölümünden yorum yazabilirsin." action-label="Ürünlere Göz At" to="/alisveris/urunler" />
    <div v-else class="panel my-reviews">
      <ReviewItem v-for="review in reviews" :key="review.id" :review="review" show-product>
        <BaseButton variant="plain" size="sm" @click="deleting = review"><BaseIcon name="trash" :size="16" />Sil</BaseButton>
      </ReviewItem>
    </div>
    <ConfirmDialog :open="!!deleting" question="Bu yorumu silmek istediğine emin misin?" @cancel="deleting = null" @confirm="confirmDelete" />
  </div>
</template>

<style scoped>
.my-reviews { display: flex; flex-direction: column; gap: 10px; }
.my-reviews :deep(.review:last-child) { border: 0; }
</style>
