<script setup lang="ts">
const { t } = useI18n()
const pillars = useLocalizedWhyMesh()
</script>

<template>
  <section id="why-mesh" class="mesh-section mesh-gradient-bg">
    <div class="mesh-container">
      <h2 class="mb-10 text-center font-display text-[clamp(1.75rem,5vw,2.75rem)] font-bold text-mesh-text-primary reveal reveal-up sm:mb-14">
        {{ t('why.title') }}
      </h2>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        <GlassPanel
          v-for="(pillar, i) in pillars"
          :key="pillar.title"
          class="reveal reveal-up why-card"
          :style="{ '--reveal-delay': `${i * 80}ms` }"
          padding="md"
        >
          <span class="text-2xl" aria-hidden="true">{{ pillar.icon }}</span>
          <h3 class="mt-4 font-display text-lg font-bold text-mesh-text-primary">
            {{ pillar.title }}
          </h3>
          <p class="mt-2 text-sm leading-relaxed text-mesh-text-secondary">
            {{ pillar.description }}
          </p>
        </GlassPanel>
      </div>
    </div>
  </section>
</template>

<style scoped>
.why-card {
  transition: transform 0.4s var(--ease-ui-out);
}
.why-card:hover {
  transform: translateY(-4px);
  transition-timing-function: var(--ease-ui-in);
}
</style>