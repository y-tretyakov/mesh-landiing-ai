<script setup lang="ts">
const { t } = useI18n()
const { ctaLabel, trackCtaClick } = useHeroAbTest()
const address = ref('')
const validationError = ref('')
const { loading, result, error, checkAddress } = useAddressCheck()
const { setFromHero, scrollToConnect } = useConnectState()
const { track } = useAnalytics()

const speedDisplay = ref(0)
const { prefersReducedMotion } = useReducedMotion()

onMounted(() => {
  if (prefersReducedMotion.value) {
    speedDisplay.value = 1000
    return
  }
  const duration = 1800
  const start = performance.now()
  const tick = (now: number) => {
    const p = Math.min((now - start) / duration, 1)
    const eased = 1 - (1 - p) ** 3
    speedDisplay.value = Math.round(1000 * eased)
    if (p < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
})

async function onSubmit() {
  validationError.value = ''
  trackCtaClick()

  if (!address.value.trim()) {
    validationError.value = t('hero.validationError')
    return
  }

  const response = await checkAddress(address.value, { source: 'hero' })
  if (response) {
    setFromHero(address.value, response.isAvailable)
    track('hero_address_check', { available: response.isAvailable })
    if (response.isAvailable) {
      setTimeout(() => scrollToConnect(), 600)
    }
  }
}
</script>

<template>
  <section id="hero" class="relative flex min-h-[100dvh] items-center overflow-hidden pt-[var(--header-height)]">
    <MeshGradient class="lg:hidden" />
    <ClientOnly>
      <div class="absolute inset-0 hidden lg:block">
        <MeshCanvas />
      </div>
    </ClientOnly>

    <div class="mesh-container relative z-10 py-12 sm:py-16 lg:py-20">
      <div class="mx-auto max-w-3xl text-center">
        <MeshBadge variant="accent" class="mb-4 reveal reveal-up">
          {{ t('hero.badge') }}
        </MeshBadge>

        <p class="mb-6 font-mono text-4xl font-medium text-mesh-accent reveal reveal-up sm:text-5xl lg:text-6xl">
          {{ speedDisplay }} <span class="text-2xl text-mesh-text-secondary sm:text-3xl">Mb/s</span>
        </p>

        <h1 class="font-display text-[clamp(2rem,8vw,4.5rem)] font-extrabold leading-[1.05] tracking-tight text-mesh-text-primary reveal reveal-up">
          {{ t('hero.title') }}
          <span class="text-mesh-accent">{{ t('hero.titleAccent') }}</span>
        </h1>

        <p class="mx-auto mt-4 max-w-xl text-base leading-relaxed text-mesh-text-secondary sm:mt-6 sm:text-lg reveal reveal-up">
          {{ t('hero.subtitle') }}
        </p>

        <form
          class="mx-auto mt-8 max-w-lg reveal reveal-up"
          @submit.prevent="onSubmit"
        >
          <div class="flex flex-col gap-3 sm:flex-row">
            <input
              v-model="address"
              type="text"
              :placeholder="t('hero.addressPlaceholder')"
              :aria-label="t('hero.addressLabel')"
              class="hero-input h-12 min-h-[48px] flex-1 rounded-mesh border border-[var(--mesh-border)] bg-mesh-surface/90 px-4 text-base backdrop-blur-sm transition-all focus:border-mesh-accent focus:outline-none focus:ring-2 focus:ring-mesh-accent/25"
              :class="{ 'hero-input--checking': loading }"
            >
            <MeshButton
              type="submit"
              variant="warm"
              size="md"
              :loading="loading"
              class="w-full sm:w-auto sm:shrink-0"
            >
              {{ loading ? t('hero.checking') : ctaLabel }}
            </MeshButton>
          </div>

          <p v-if="validationError" class="mt-3 text-sm text-red-500" role="alert">
            {{ validationError }}
          </p>

          <div
            v-if="result || error"
            class="mt-4 rounded-mesh-lg p-4 text-left text-sm sm:text-base"
            :class="result?.isAvailable ? 'bg-mesh-success/10 text-mesh-success result-flash' : 'bg-red-500/10 text-red-500 result-flash'"
            role="status"
            aria-live="polite"
          >
            {{ error || result?.message }}
          </div>
        </form>

        <div class="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs text-mesh-text-secondary sm:gap-6 sm:text-sm reveal reveal-up">
          <span class="flex items-center gap-1.5">
            <span class="h-2 w-2 rounded-full bg-mesh-success" />
            {{ t('hero.perk1') }}
          </span>
          <span class="flex items-center gap-1.5">
            <span class="h-2 w-2 rounded-full bg-mesh-accent" />
            {{ t('hero.perk2') }}
          </span>
          <span class="flex items-center gap-1.5">
            <span class="h-2 w-2 rounded-full bg-mesh-warm" />
            {{ t('hero.perk3') }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-input--checking {
  animation: input-pulse 1.2s var(--ease-reveal-in) infinite;
  box-shadow: 0 0 0 3px rgba(194, 65, 12, 0.15);
}

@keyframes input-pulse {
  0%, 100% { box-shadow: 0 0 0 3px rgba(194, 65, 12, 0.12); }
  50% { box-shadow: 0 0 0 6px rgba(194, 65, 12, 0.22); }
}

.result-flash {
  animation: result-in 0.45s var(--ease-reveal-in) both;
}

@keyframes result-in {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>