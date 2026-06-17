<script setup lang="ts">
import { reviews as fallbackReviews } from '~/utils/reviews'
import { tariffPlans } from '~/utils/tariffs'

const { t } = useI18n()
const { data } = await useFetch<{ reviews: typeof fallbackReviews }>('/api/reviews')

const reviewList = computed(() => {
  const api = data.value?.reviews
  if (!api?.length) return fallbackReviews
  return api.map((r: Record<string, unknown>) => ({
    id: String(r.id),
    author: String(r.author),
    district: String(r.district || ''),
    tariffId: String(r.tariff_id || r.tariffId || 'standart'),
    rating: Number(r.rating),
    text: String(r.text),
  }))
})

function getTariffName(id: string) {
  return tariffPlans.find(p => p.id === id)?.name ?? id
}
</script>

<template>
  <section id="reviews" class="mesh-section">
    <div class="mesh-container">
      <h2 class="mb-8 text-center font-display text-[clamp(1.75rem,5vw,2.75rem)] font-bold text-mesh-text-primary reveal reveal-up sm:mb-12">
        {{ t('reviews.title') }}
      </h2>

      <div class="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-3 lg:gap-6">
        <GlassPanel
          v-for="(review, i) in reviewList"
          :key="review.id"
          class="reveal reveal-up w-[min(85vw,340px)] shrink-0 snap-center sm:w-auto"
          :style="{ '--reveal-delay': `${i * 80}ms` }"
          padding="md"
        >
          <div class="flex gap-0.5 text-mesh-warm" :aria-label="t('reviews.rating', { n: review.rating })">
            <span v-for="n in review.rating" :key="n">★</span>
          </div>
          <p class="mt-4 text-sm leading-relaxed text-mesh-text-primary">
            «{{ review.text }}»
          </p>
          <div class="mt-4 flex items-center justify-between text-xs text-mesh-text-secondary">
            <span class="font-semibold text-mesh-text-primary">{{ review.author }}</span>
            <span>{{ review.district }} · {{ getTariffName(review.tariffId) }}</span>
          </div>
        </GlassPanel>
      </div>
    </div>
  </section>
</template>