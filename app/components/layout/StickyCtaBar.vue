<script setup lang="ts">
const { t } = useI18n()
const visible = ref(false)

watch(visible, (show) => {
  if (!import.meta.client) return
  document.documentElement.style.setProperty('--sticky-cta-height', show ? '72px' : '0px')
})

let heroObserver: IntersectionObserver | null = null

onMounted(() => {
  const hero = document.getElementById('hero')
  if (!hero) return

  heroObserver = new IntersectionObserver(
    ([entry]) => { visible.value = !entry.isIntersecting },
    { threshold: 0 },
  )
  heroObserver.observe(hero)
})

onUnmounted(() => {
  heroObserver?.disconnect()
})
</script>

<template>
  <Transition name="slide-up">
    <div
      v-if="visible"
      class="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--mesh-border)] mesh-glass px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:hidden"
    >
      <div class="flex gap-3">
        <MeshButton variant="secondary" size="md" href="#hero" class="flex-1">
          {{ t('sticky.check') }}
        </MeshButton>
        <MeshButton variant="warm" size="md" href="tel:+380966860428" class="flex-1">
          {{ t('sticky.call') }}
        </MeshButton>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.slide-up-enter-active {
  transition:
    transform 0.42s var(--ease-reveal-in),
    opacity 0.36s var(--ease-reveal-in);
}
.slide-up-leave-active {
  transition:
    transform 0.34s var(--ease-reveal-out),
    opacity 0.28s var(--ease-reveal-out);
}
.slide-up-enter-from,
.slide-up-leave-to {
  transform: translateY(100%);
  opacity: 0;
}
</style>