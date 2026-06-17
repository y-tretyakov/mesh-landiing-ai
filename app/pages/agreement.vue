<script setup lang="ts">
import agreementUk from '~/content/agreement.uk.html?raw'

const { t } = useI18n()

useSeoMeta({
  title: () => t('agreement.seoTitle'),
  description: () => t('agreement.seoDescription'),
})
</script>

<template>
  <div class="min-h-[100dvh] bg-mesh-void">
    <header class="sticky top-0 z-40 mesh-glass shadow-mesh">
      <div class="mesh-container flex h-16 items-center justify-between">
        <NuxtLink to="/" class="flex items-center gap-3">
          <MeshLogo size="sm" />
          <div>
            <div class="font-display text-lg font-bold">{{ t('brand.name') }}</div>
            <div class="text-xs text-mesh-text-secondary">{{ t('brand.tagline') }}</div>
          </div>
        </NuxtLink>
        <NuxtLink to="/" class="text-sm text-mesh-text-secondary hover:text-mesh-accent">
          {{ t('agreement.backHome') }}
        </NuxtLink>
      </div>
    </header>

    <main class="mesh-container py-10 sm:py-14">
      <article class="mx-auto max-w-3xl rounded-mesh-xl border border-[var(--mesh-border)] bg-mesh-surface p-6 shadow-mesh sm:p-12">
        <h1 class="mb-8 text-center font-display text-3xl font-bold text-mesh-accent md:text-4xl">
          {{ t('agreement.title') }}
        </h1>

        <div
          class="agreement-doc prose prose-sm max-w-none text-mesh-text-secondary dark:prose-invert sm:prose-base"
          v-html="agreementUk"
        />
      </article>
    </main>

    <AppFooter />

    <ScrollToTop show-home />
  </div>
</template>

<style>
.agreement-doc .p-id {
  display: inline-block;
  min-width: 2.5rem;
  font-weight: 600;
  color: var(--mesh-accent-primary);
}

.agreement-doc dl {
  margin: 1.25rem 0;
}

.agreement-doc dl dt {
  margin-top: 1rem;
  font-weight: 600;
  color: var(--mesh-text-primary);
}

.agreement-doc dl dd {
  margin-left: 0;
  margin-top: 0.25rem;
  padding-left: 1rem;
  border-left: 2px solid var(--mesh-border);
}

.agreement-doc a {
  color: var(--mesh-accent-primary);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.agreement-doc a:hover {
  opacity: 0.85;
}
</style>