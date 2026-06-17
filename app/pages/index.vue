<script setup lang="ts">
const config = useRuntimeConfig()

useSeoMeta({
  title: 'MESH — Високошвидкісний Інтернет з AI-помічником',
  description: 'Стабільне оптоволоконне з\'єднання до 1 Гбіт/с у м. Чугуїв. Тарифи, AI-консультант, підключення онлайн.',
  ogTitle: 'MESH — Високошвидкісний Інтернет',
  ogDescription: 'Оптоволокно GPON до 1 Гбіт/с у Чугуєві та районі.',
  ogUrl: config.public.siteUrl,
  twitterCard: 'summary_large_image',
})

useHead({
  link: [{ rel: 'canonical', href: config.public.siteUrl }],
})
</script>

<template>
  <div class="relative">
    <ClientOnly>
      <PlexusBackground />
    </ClientOnly>
    <JsonLd />
    <AppHeader />
    <StickyCtaBar />
    <ScrollToTop />
    <AiCopilotFab />

    <main id="main-content">
      <HeroSection />
      <TrustBar />
      <NetworkStats />
      <SpeedTestWidget />
      <AudienceBento />
      <TariffGrid />
      <TariffCompare />
      <TariffCalculator />
      <WhyMesh />
      <ReviewsCarousel />
      <AiCopilot />
      <FaqAccordion />
      <ConnectWizard />
    </main>

    <AppFooter />
  </div>
</template>