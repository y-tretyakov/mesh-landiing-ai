<script setup lang="ts">
const { t } = useI18n()

const props = withDefaults(defineProps<{
  showHome?: boolean
}>(), {
  showHome: false,
})

const visible = ref(false)
const scrollProgress = ref(0)

const updateScroll = () => {
  visible.value = window.scrollY > 300

  const maxScroll = document.documentElement.scrollHeight - window.innerHeight
  scrollProgress.value = maxScroll > 0
    ? Math.min(1, Math.max(0, window.scrollY / maxScroll))
    : 0
}

const scrollToTop = () => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
}

const showScrollBtn = computed(() => visible.value || !props.showHome)

onMounted(() => {
  window.addEventListener('scroll', updateScroll, { passive: true })
  window.addEventListener('resize', updateScroll, { passive: true })
  updateScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateScroll)
  window.removeEventListener('resize', updateScroll)
})
</script>

<template>
  <div
    class="fixed right-4 z-50 sm:right-6"
    :class="[
      'bottom-[calc(var(--sticky-cta-height)+1rem+env(safe-area-inset-bottom,0px))] sm:bottom-8',
    ]"
  >
    <!-- Agreement page: home sits in scroll-to-top slot until user scrolls -->
    <div
      v-if="props.showHome"
      class="fab-stack"
      :class="{ 'fab-stack--expanded': visible }"
    >
      <div class="fab-scroll-slot" :class="{ 'fab-scroll-slot--open': visible }">
        <ScrollTopFabButton :progress="scrollProgress" @click="scrollToTop" />
      </div>

      <NuxtLink
        to="/"
        class="fab-btn fab-btn--home"
        :aria-label="t('common.goHome')"
      >
        <svg class="h-5 w-5 sm:h-6 sm:w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      </NuxtLink>
    </div>

    <!-- Default: scroll-to-top only -->
    <div
      v-else
      class="scroll-top-btn"
      :class="showScrollBtn ? 'scroll-top-btn--visible' : 'scroll-top-btn--hidden'"
    >
      <ScrollTopFabButton :progress="scrollProgress" @click="scrollToTop" />
    </div>
  </div>
</template>

<style scoped>
.fab-btn {
  @apply flex h-12 w-12 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mesh-accent sm:h-14 sm:w-14;
}

.fab-btn--home {
  @apply border border-[var(--mesh-border)] bg-mesh-surface text-mesh-accent shadow-mesh;
  transition: transform 0.45s var(--ease-reveal-in);
}

.fab-btn--home:hover {
  transform: scale(1.05);
}

/* flex-col-reverse: scroll slot at bottom, home above when expanded */
.fab-stack {
  display: flex;
  flex-direction: column-reverse;
  align-items: center;
  gap: 0;
  transition: gap 0.45s var(--ease-reveal-in);
}

.fab-stack--expanded {
  gap: 0.75rem;
}

.fab-scroll-slot {
  overflow: hidden;
  max-height: 0;
  opacity: 0;
  transform: translateY(16px);
  transition:
    max-height 0.45s var(--ease-reveal-in),
    opacity 0.38s var(--ease-reveal-in),
    transform 0.45s var(--ease-reveal-in);
}

.fab-scroll-slot--open {
  max-height: 3.5rem;
  opacity: 1;
  transform: translateY(0);
}

@media (min-width: 640px) {
  .fab-scroll-slot--open {
    max-height: 3.75rem;
  }
}

.scroll-top-btn {
  transition:
    transform 0.45s var(--ease-reveal-in),
    opacity 0.38s var(--ease-reveal-in);
}

.scroll-top-btn--visible {
  transform: translateY(0);
  opacity: 1;
}

.scroll-top-btn--hidden {
  pointer-events: none;
  transform: translateY(16px);
  opacity: 0;
  transition:
    transform 0.32s var(--ease-reveal-out),
    opacity 0.26s var(--ease-reveal-out);
}

@media (prefers-reduced-motion: reduce) {
  .fab-stack,
  .fab-scroll-slot,
  .fab-btn--home,
  .scroll-top-btn {
    transition: none;
  }
}
</style>