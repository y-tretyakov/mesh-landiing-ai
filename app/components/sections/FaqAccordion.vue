<script setup lang="ts">
const { t } = useI18n()
const faqItems = useLocalizedFaq()
const openId = ref<string | null>(null)

watch(faqItems, (items) => {
  if (!openId.value && items[0]) openId.value = items[0].id
}, { immediate: true })

function toggle(id: string) {
  openId.value = openId.value === id ? null : id
}
</script>

<template>
  <section id="faq" class="mesh-section mesh-gradient-bg">
    <div class="mesh-container">
      <div class="mx-auto max-w-2xl">
        <h2 class="text-center font-display text-[clamp(1.75rem,5vw,2.75rem)] font-bold text-mesh-text-primary reveal reveal-up">
          {{ t('faq.title') }}
        </h2>

        <div class="mt-8 space-y-3 reveal reveal-up">
          <div
            v-for="item in faqItems"
            :key="item.id"
            class="overflow-hidden rounded-mesh-lg border border-[var(--mesh-border)] bg-mesh-surface"
          >
            <button
              type="button"
              class="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-mesh-text-primary transition-colors duration-300 hover:bg-mesh-accent/5"
              style="transition-timing-function: var(--ease-ui-out)"
              :aria-expanded="openId === item.id"
              @click="toggle(item.id)"
            >
              <span>{{ item.question }}</span>
              <svg
                class="faq-chevron h-5 w-5 shrink-0 text-mesh-accent"
                :class="openId === item.id ? 'faq-chevron--open' : ''"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="2"
              >
                <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <Transition name="faq-panel">
              <div
                v-show="openId === item.id"
                class="border-t border-[var(--mesh-border)] px-5 py-4 text-sm leading-relaxed text-mesh-text-secondary sm:text-base"
              >
                {{ item.answer }}
              </div>
            </Transition>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.faq-chevron {
  transition: transform 0.38s var(--ease-reveal-in);
}
.faq-chevron--open {
  transform: rotate(180deg);
  transition-timing-function: var(--ease-reveal-out);
}

.faq-panel-enter-active {
  transition:
    opacity 0.36s var(--ease-reveal-in),
    transform 0.4s var(--ease-reveal-in);
}
.faq-panel-leave-active {
  transition:
    opacity 0.28s var(--ease-reveal-out),
    transform 0.32s var(--ease-reveal-out);
}
.faq-panel-enter-from,
.faq-panel-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>