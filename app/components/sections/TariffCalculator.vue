<script setup lang="ts">
const { t } = useI18n()
const { devices, users, gaming, streaming4k, remoteWork, result } = useTariffCalculator()
const { setTariff, scrollToConnect } = useConnectState()

const reasonText = computed(() => t(`content.calculatorReasons.${result.value.reasonKey}`))

function applyRecommendation() {
  setTariff(result.value.plan.id)
  scrollToConnect()
}
</script>

<template>
  <section id="tariff-calculator" class="mesh-section">
    <div class="mesh-container">
      <div class="mx-auto max-w-2xl">
        <h2 class="text-center font-display text-[clamp(1.75rem,5vw,2.75rem)] font-bold text-mesh-text-primary reveal reveal-up">
          {{ t('calculator.title') }}
        </h2>
        <p class="mt-4 text-center text-base text-mesh-text-secondary reveal reveal-up">
          {{ t('calculator.subtitle') }}
        </p>

        <GlassPanel class="mt-8 reveal reveal-up" padding="lg">
          <div class="space-y-6">
            <div>
              <label class="mb-3 flex items-center justify-between text-sm font-medium">
                <span>{{ t('calculator.devices') }}</span>
                <span class="font-mono text-mesh-accent">{{ devices }}</span>
              </label>
              <input
                v-model.number="devices"
                type="range"
                min="1"
                max="15"
                class="h-2 w-full cursor-pointer appearance-none rounded-full bg-mesh-accent/20 accent-mesh-accent"
              >
            </div>

            <div>
              <label class="mb-3 flex items-center justify-between text-sm font-medium">
                <span>{{ t('calculator.users') }}</span>
                <span class="font-mono text-mesh-accent">{{ users }}</span>
              </label>
              <input
                v-model.number="users"
                type="range"
                min="1"
                max="8"
                class="h-2 w-full cursor-pointer appearance-none rounded-full bg-mesh-accent/20 accent-mesh-accent"
              >
            </div>

            <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <label class="flex min-h-[48px] cursor-pointer items-center gap-3 rounded-mesh border border-[var(--mesh-border)] p-3 transition-colors has-[:checked]:border-mesh-accent has-[:checked]:bg-mesh-accent/5">
                <input v-model="gaming" type="checkbox" class="h-5 w-5 accent-mesh-accent">
                <span class="text-sm font-medium">{{ t('calculator.gaming') }}</span>
              </label>
              <label class="flex min-h-[48px] cursor-pointer items-center gap-3 rounded-mesh border border-[var(--mesh-border)] p-3 transition-colors has-[:checked]:border-mesh-accent has-[:checked]:bg-mesh-accent/5">
                <input v-model="streaming4k" type="checkbox" class="h-5 w-5 accent-mesh-accent">
                <span class="text-sm font-medium">{{ t('calculator.streaming4k') }}</span>
              </label>
              <label class="flex min-h-[48px] cursor-pointer items-center gap-3 rounded-mesh border border-[var(--mesh-border)] p-3 transition-colors has-[:checked]:border-mesh-accent has-[:checked]:bg-mesh-accent/5">
                <input v-model="remoteWork" type="checkbox" class="h-5 w-5 accent-mesh-accent">
                <span class="text-sm font-medium">{{ t('calculator.remoteWork') }}</span>
              </label>
            </div>
          </div>

          <div class="mt-8 rounded-mesh-lg border border-mesh-accent/20 bg-mesh-accent/5 p-6">
            <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p class="text-sm text-mesh-text-secondary">{{ t('calculator.recommended') }}</p>
                <p class="font-display text-2xl font-bold text-mesh-text-primary">
                  {{ result.plan.name }}
                  <span class="text-base font-normal text-mesh-text-secondary">— {{ result.plan.price }} {{ t('common.perMonth') }}</span>
                </p>
                <p class="mt-2 text-sm text-mesh-text-secondary">{{ reasonText }}</p>
              </div>
              <MeshButton variant="primary" size="md" class="w-full shrink-0 sm:w-auto" @click="applyRecommendation">
                {{ t('calculator.connect') }}
              </MeshButton>
            </div>
          </div>
        </GlassPanel>
      </div>
    </div>
  </section>
</template>