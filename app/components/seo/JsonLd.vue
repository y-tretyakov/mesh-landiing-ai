<script setup lang="ts">
import { tariffPlans } from '~/utils/tariffs'
import { faqItems } from '~/utils/faq'

const config = useRuntimeConfig()

const schema = computed(() => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'LocalBusiness',
      '@id': `${config.public.siteUrl}/#organization`,
      name: 'MESH',
      description: 'Інтернет-провайдер у м. Чугуїв. Оптоволокно GPON до 1 Гбіт/с.',
      url: config.public.siteUrl,
      telephone: '+380966860428',
      email: 'tov.bpplus@gmail.com',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Чугуїв',
        addressRegion: 'Харківська область',
        addressCountry: 'UA',
      },
      areaServed: 'Чугуїв та район',
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqItems.map(item => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
    ...tariffPlans.map(plan => ({
      '@type': 'Product',
      name: `MESH ${plan.name}`,
      description: `Тариф ${plan.name} — ${plan.speed}`,
      offers: {
        '@type': 'Offer',
        price: plan.price,
        priceCurrency: 'UAH',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: plan.price,
          priceCurrency: 'UAH',
          unitText: 'місяць',
        },
      },
    })),
  ],
}))

useHead({
  script: [
    {
      type: 'application/ld+json',
      children: computed(() => JSON.stringify(schema.value)),
    },
  ],
})
</script>

<template>
  <span class="sr-only" aria-hidden="true">JSON-LD</span>
</template>