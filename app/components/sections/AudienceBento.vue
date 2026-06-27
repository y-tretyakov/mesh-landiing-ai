<script setup lang="ts">
const { t } = useI18n()
const audiences = useLocalizedAudiences()
const { setTariff, scrollToConnect } = useConnectState()

function selectTariff(tariffId: string) {
  setTariff(tariffId)
  scrollToConnect()
}
</script>

<template>
  <section id="audiences" class="mesh-section">
    <div class="mesh-container">
      <div class="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
        <h2 class="font-display text-[clamp(1.75rem,5vw,2.75rem)] font-bold text-mesh-text-primary reveal reveal-up">
          {{ t('audiences.title') }}
        </h2>
        <p class="mt-4 text-base text-mesh-text-secondary sm:text-lg reveal reveal-up">
          {{ t('audiences.subtitle') }}
        </p>
      </div>

      <div class="space-y-6 lg:space-y-8">
        <article
          v-for="(audience, i) in audiences"
          :key="audience.id"
          :id="`audience-${audience.id}`"
          class="reveal overflow-hidden rounded-mesh-xl border border-[var(--mesh-border)] bg-mesh-surface shadow-mesh"
          :class="i % 2 === 1 ? 'reveal-right' : 'reveal-left'"
        >
          <div
            class="flex flex-col"
            :class="i % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'"
          >
            <div class="relative aspect-[16/10] w-full overflow-hidden lg:aspect-auto lg:w-1/2">
              <NuxtImg
                :src="audience.image"
                :alt="audience.imageAlt"
                class="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
                width="640"
                height="400"
                format="webp"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-mesh-void/80 to-transparent lg:bg-gradient-to-r" />
            </div>

            <div class="flex flex-1 flex-col justify-center p-6 sm:p-8 lg:p-10">
              <MeshBadge variant="accent" class="mb-4 w-fit">
                {{ audience.nodeType }}
              </MeshBadge>
              <p class="text-sm font-medium text-mesh-accent">{{ audience.subtitle }}</p>
              <h3 class="mt-2 font-display text-xl font-bold text-mesh-text-primary sm:text-2xl">
                {{ audience.title }}
              </h3>
              <p class="mt-3 text-sm leading-relaxed text-mesh-text-secondary sm:text-base">
                {{ audience.description }}
              </p>
              <ul class="mt-4 space-y-2">
                <li
                  v-for="highlight in audience.highlights"
                  :key="highlight"
                  class="flex items-start gap-2 text-sm text-mesh-text-primary"
                >
                  <svg class="mt-0.5 h-4 w-4 shrink-0 text-mesh-accent" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                  </svg>
                  {{ highlight }}
                </li>
              </ul>
              <MeshButton
                variant="secondary"
                size="md"
                class="mt-6 w-full sm:w-auto"
                @click="selectTariff(audience.tariffId)"
              >
                {{ audience.cta }}
              </MeshButton>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>