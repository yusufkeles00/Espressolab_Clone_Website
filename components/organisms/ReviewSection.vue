<script setup lang="ts">
import type { Product, Review } from '~/types'

/** Ürün yorumları. Yorumlar tarayıcıda yüklenir; ürün sayfasının sunucu çıktısını yavaşlatmaz. */
const props = defineProps<{ product: Product }>()
const auth = useAuthStore()
const ui = useUiStore()
const toast = useToast()

const reviews = ref<Review[]>([])
const state = ref<'loading' | 'ready' | 'error'>('loading')
const load = async (): Promise<void> => {
  state.value = 'loading'
  try {
    reviews.value = await useBackend().listProductReviews(props.product.id)
    state.value = 'ready'
  } catch {
    state.value = 'error'
  }
}
onMounted(load)
watch(() => props.product.id, load)

const average = computed(() => (reviews.value.length ? reviews.value.reduce((sum, review) => sum + review.rating, 0) / reviews.value.length : 0))
const hasReviewed = computed(() => reviews.value.some((review) => review.userId === auth.user?.uid))

const rating = ref(0)
const text = ref('')
const errors = reactive({ rating: null as string | null, text: null as string | null })
const isSending = ref(false)

const submit = async (): Promise<void> => {
  const user = auth.user
  if (!user) return
  errors.rating = rating.value ? null : 'Bir puan seç.'
  const length = text.value.trim().length
  errors.text = length < 10 ? 'Yorum en az 10 karakter olmalı.' : length > 1000 ? 'Yorum en fazla 1000 karakter olabilir.' : null
  if (errors.rating || errors.text) return
  isSending.value = true
  try {
    const review = await useBackend().createReview(user, { productId: props.product.id, productSlug: props.product.slug, productName: props.product.name, rating: rating.value, text: text.value.trim() })
    reviews.value = [review, ...reviews.value]
    rating.value = 0
    text.value = ''
    toast.success('Yorumun yayımlandı.')
  } catch (failure) {
    toast.error(errorMessage(failure))
  } finally {
    isSending.value = false
  }
}
</script>

<template>
  <section id="yorumlar" class="reviews" aria-labelledby="reviews-title">
    <div class="reviews__summary">
      <h2 id="reviews-title">Değerlendirmeler</h2>
      <p v-if="reviews.length"><BaseRating :value="average" /> <b>{{ average.toLocaleString('tr-TR', { maximumFractionDigits: 1 }) }}</b> ({{ reviews.length }} yorum)</p>
    </div>

    <ClientOnly>
      <form v-if="auth.isSignedIn && !hasReviewed" class="reviews__form" novalidate @submit.prevent="submit">
        <StarRatingInput v-model="rating" :error="errors.rating" />
        <div class="reviews__field">
          <label for="review-text">Yorumun</label>
          <BaseTextarea id="review-text" v-model="text" name="review" placeholder="Tadı, öğütümü, paketi... Deneyimini paylaş." :invalid="!!errors.text" describedby="review-note" />
          <p id="review-note" :class="{ 'is-error': errors.text }" :role="errors.text ? 'alert' : undefined">{{ errors.text ?? `${text.trim().length}/1000` }}</p>
        </div>
        <BaseButton type="submit" :loading="isSending">{{ isSending ? 'Gönderiliyor...' : 'Yorumu Gönder' }}</BaseButton>
      </form>
      <p v-else-if="hasReviewed" class="reviews__note">Bu ürünü değerlendirdin. Yorumlarını <NuxtLink to="/hesabim/yorumlarim">Yorumlarım</NuxtLink> sayfasından yönetebilirsin.</p>
      <div v-else-if="auth.status === 'guest'" class="reviews__note">
        <p>Yorum yazmak için giriş yapmalısın.</p>
        <BaseButton variant="outline" @click="ui.open('login')">Giriş Yap</BaseButton>
      </div>
    </ClientOnly>

    <div aria-live="polite">
      <div v-if="state === 'loading'" class="reviews__loading"><BaseSkeleton v-for="n in 2" :key="n" height="72px" radius="10px" /></div>
      <StatusMessage v-else-if="state === 'error'" icon="alert" title="Yorumlar yüklenemedi" action-label="Yeniden dene" @action="load" />
      <p v-else-if="!reviews.length" class="reviews__empty">Bu ürün için henüz yorum yok. İlk yorumu sen yaz.</p>
      <ReviewItem v-for="review in reviews" v-else :key="review.id" :review="review" />
    </div>
  </section>
</template>

<style scoped>
.reviews { display: flex; flex-direction: column; gap: 16px; margin-top: 32px; padding: 24px; border: 1px solid var(--line); border-radius: 10px; }
.reviews__summary { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
.reviews h2 { font-size: 18px; font-weight: 600; }
.reviews__summary p { display: flex; align-items: center; gap: 6px; font-size: 14px; }
.reviews__form { display: flex; flex-direction: column; align-items: flex-start; gap: 14px; padding: 16px; border-radius: 10px; background: var(--surface-2); }
.reviews__field { display: flex; flex-direction: column; gap: 6px; width: 100%; }
.reviews__field label { font-size: 13px; font-weight: 600; }
.reviews__field p { color: var(--muted); font-size: 12px; text-align: right; }
.reviews__field p.is-error { color: var(--red); text-align: left; }
.reviews__note { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; padding: 14px 16px; border-radius: 10px; background: var(--surface-2); font-size: 14px; }
.reviews__note a { color: var(--red); font-weight: 600; }
.reviews__empty { color: var(--muted); font-size: 14px; }
.reviews__loading { display: flex; flex-direction: column; gap: 10px; }
</style>
