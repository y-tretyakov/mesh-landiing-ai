<script setup lang="ts">
defineProps<{
  open: boolean
}>()

const emit = defineEmits<{
  close: []
}>()

const { t } = useI18n()
const router = useRouter()

const navItems = computed(() => [
  { label: t('nav.tariffs'), href: '#tariffs' },
  { label: t('nav.benefits'), href: '#why-mesh' },
  { label: t('nav.reviews'), href: '#reviews' },
  { label: t('nav.faq'), href: '#faq' },
  { label: t('nav.ai'), href: '#ai-advisor' },
  { label: t('nav.agreement'), to: '/agreement' },
])

function navigate(href: string) {
  emit('close')
  if (!import.meta.client) return
  const el = document.querySelector(href)
  el?.scrollIntoView({ behavior: 'smooth' })
}

function navigateTo(to: string) {
  emit('close')
  router.push(to)
}
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="open"
        class="fixed inset-0 z-50 lg:hidden"
        role="dialog"
        aria-modal="true"
        :aria-label="t('nav.mainNav')"
      >
        <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" @click="emit('close')" />

        <nav class="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-mesh-surface shadow-mesh-lg">
          <div class="flex items-center justify-between border-b border-[var(--mesh-border)] px-4 py-4">
            <span class="font-display text-lg font-bold">{{ t('nav.menuTitle') }}</span>
            <button
              type="button"
              class="flex h-12 w-12 items-center justify-center rounded-mesh hover:bg-mesh-accent/10"
              :aria-label="t('nav.closeMenu')"
              @click="emit('close')"
            >
              <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <ul class="flex-1 overflow-y-auto px-4 py-6">
            <li
              v-for="item in navItems"
              :key="item.href ?? item.to"
              class="border-b border-[var(--mesh-border)] last:border-0"
            >
              <button
                v-if="item.to"
                type="button"
                class="flex min-h-[52px] w-full items-center text-left text-lg font-medium text-mesh-text-primary transition-colors hover:text-mesh-accent"
                @click="navigateTo(item.to)"
              >
                {{ item.label }}
              </button>
              <button
                v-else
                type="button"
                class="flex min-h-[52px] w-full items-center text-left text-lg font-medium text-mesh-text-primary transition-colors hover:text-mesh-accent"
                @click="navigate(item.href!)"
              >
                {{ item.label }}
              </button>
            </li>
          </ul>

          <div class="space-y-3 border-t border-[var(--mesh-border)] p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
            <MeshButton variant="primary" size="lg" class="w-full" @click="navigate('#connect')">
              {{ t('nav.connect') }}
            </MeshButton>
            <MeshButton
              variant="secondary"
              size="md"
              class="w-full"
              href="https://billing.mesh.org.ua:9443/"
              external
            >
              {{ t('nav.cabinet') }}
            </MeshButton>
          </div>
        </nav>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.fade-enter-active {
  transition: opacity 0.32s var(--ease-reveal-in);
}
.fade-leave-active {
  transition: opacity 0.24s var(--ease-reveal-out);
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>