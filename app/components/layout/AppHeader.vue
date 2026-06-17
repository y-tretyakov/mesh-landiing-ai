<script setup lang="ts">
const { t } = useI18n()
const mobileNavOpen = ref(false)
const scrolled = ref(false)

const navItems = computed(() => [
  { label: t('nav.tariffs'), href: '#tariffs' },
  { label: t('nav.benefits'), href: '#why-mesh' },
  { label: t('nav.faq'), href: '#faq' },
  { label: t('nav.agreement'), to: '/agreement' },
])

const onScroll = () => { scrolled.value = window.scrollY > 20 }

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-40 transition-all duration-300"
    :class="scrolled ? 'mesh-glass shadow-mesh' : 'bg-transparent'"
  >
    <div class="mesh-container flex h-[var(--header-height)] items-center justify-between gap-2 sm:gap-4">
      <NuxtLink to="/" class="flex min-h-[48px] items-center gap-2.5 sm:gap-3">
        <MeshLogo size="sm" />
        <div class="leading-tight">
          <div class="font-display text-base font-bold tracking-wide sm:text-lg">{{ t('brand.name') }}</div>
          <div class="hidden text-[10px] text-mesh-text-secondary sm:block sm:text-xs">{{ t('brand.tagline') }}</div>
        </div>
      </NuxtLink>

      <nav class="hidden items-center gap-1 lg:flex" :aria-label="t('nav.mainNav')">
        <template v-for="item in navItems" :key="item.href ?? item.to">
          <NuxtLink
            v-if="item.to"
            :to="item.to"
            class="rounded-mesh px-3 py-2 text-sm font-medium text-mesh-text-secondary transition-colors hover:text-mesh-accent"
          >
            {{ item.label }}
          </NuxtLink>
          <a
            v-else
            :href="item.href"
            class="rounded-mesh px-3 py-2 text-sm font-medium text-mesh-text-secondary transition-colors hover:text-mesh-accent"
          >
            {{ item.label }}
          </a>
        </template>
        <a
          href="#ai-advisor"
          class="rounded-mesh px-3 py-2 text-sm font-medium text-mesh-accent transition-colors hover:text-mesh-warm"
        >
          {{ t('nav.ai') }}
        </a>
      </nav>

      <div class="flex items-center gap-1 sm:gap-2">
        <LocaleToggle class="hidden sm:flex" />
        <ThemeToggle />
        <MeshButton
          variant="primary"
          size="sm"
          href="https://billing.mesh.org.ua:9443/"
          external
          class="hidden sm:inline-flex"
        >
          {{ t('nav.cabinet') }}
        </MeshButton>
        <button
          type="button"
          class="flex h-12 w-12 items-center justify-center rounded-mesh lg:hidden"
          :aria-label="t('nav.openMenu')"
          @click="mobileNavOpen = true"
        >
          <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </div>

    <MobileNav :open="mobileNavOpen" @close="mobileNavOpen = false" />
  </header>
</template>