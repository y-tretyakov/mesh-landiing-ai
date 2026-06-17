<script setup lang="ts">
const { t } = useI18n()
const plans = useLocalizedTariffs()
const { setTariff, scrollToConnect } = useConnectState()

const accentMap = {
  econom: 'border-mesh-econom/30 hover:shadow-[0_0_40px_rgba(245,158,11,0.15)]',
  standart: 'border-mesh-standart/30 hover:shadow-[0_0_40px_rgba(16,185,129,0.15)]',
  premium: 'border-mesh-premium/30 hover:shadow-[0_0_40px_rgba(139,92,246,0.15)]',
}

const priceColor = {
  econom: 'text-mesh-econom',
  standart: 'text-mesh-standart',
  premium: 'text-mesh-premium',
}

function connect(planId: string) {
  setTariff(planId)
  scrollToConnect()
}
</script>

<template>
  <section id="tariffs" class="mesh-section mesh-gradient-bg">
    <div class="mesh-container">
      <div class="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
        <h2 class="font-display text-[clamp(1.75rem,5vw,2.75rem)] font-bold text-mesh-text-primary reveal reveal-up">
          {{ t('tariffs.title') }}
        </h2>
        <p class="mt-4 text-base text-mesh-text-secondary reveal reveal-up">
          {{ t('tariffs.subtitle') }}
        </p>
      </div>

      <div class="tariff-snap">
        <article
          v-for="(plan, i) in plans"
          :key="plan.id"
          class="tariff-card reveal reveal-up relative flex flex-col rounded-mesh-xl border bg-mesh-surface p-6 shadow-mesh sm:p-8"
          :class="[accentMap[plan.accent], plan.recommended ? 'ring-2 ring-mesh-standart/50' : '']"
          :style="{ '--reveal-delay': `${i * 100}ms` }"
        >
          <MeshBadge
            v-if="plan.recommended"
            variant="standart"
            class="absolute -top-3 left-1/2 -translate-x-1/2"
          >
            {{ t('tariffs.popular') }}
          </MeshBadge>

          <MeshBadge :variant="plan.accent" class="mb-4 w-fit">
            {{ plan.name }}
          </MeshBadge>

          <div class="font-display text-4xl font-bold sm:text-5xl" :class="priceColor[plan.accent]">
            {{ plan.price }}
            <span class="text-base font-normal text-mesh-text-secondary">{{ t('tariffs.perMonth') }}</span>
          </div>
          <p class="mt-1 font-mono text-sm text-mesh-text-secondary">{{ plan.daily }}</p>

          <p class="mt-6 font-mono text-lg font-medium text-mesh-text-primary">
            {{ plan.speed }}
          </p>

          <ul class="mt-6 flex-1 space-y-3">
            <li
              v-for="feature in plan.features"
              :key="feature"
              class="flex items-start gap-2 text-sm text-mesh-text-secondary"
            >
              <svg class="mt-0.5 h-4 w-4 shrink-0 text-mesh-accent" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
              </svg>
              {{ feature }}
            </li>
          </ul>

          <MeshButton
            :variant="plan.recommended ? 'primary' : 'secondary'"
            size="lg"
            class="mt-8 w-full"
            @click="connect(plan.id)"
          >
            {{ t('tariffs.connect') }}
          </MeshButton>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.tariff-card {
  transition:
    transform 0.4s var(--ease-ui-out),
    box-shadow 0.4s var(--ease-ui-out),
    border-color 0.35s var(--ease-ui-out);
}
.tariff-card:hover {
  transform: translateY(-4px) scale(1.02);
  transition-timing-function: var(--ease-ui-in);
}
</style>