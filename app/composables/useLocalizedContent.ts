import { tariffPlans, type TariffPlan } from '~/utils/tariffs'
import { audienceSections, type AudienceSection } from '~/utils/audiences'
import { networkStats, type NetworkStat } from '~/utils/network-stats'
import { faqItems as defaultFaq } from '~/utils/faq'

export function useLocalizedTariffs() {
  const { t, te } = useI18n()

  return computed<TariffPlan[]>(() =>
    tariffPlans.map((plan) => {
      const prefix = `content.tariffs.${plan.id}`
      const features: string[] = []
      for (let i = 0; i < plan.features.length; i++) {
        const key = `${prefix}.features.${i}`
        features.push(te(key) ? t(key) : plan.features[i])
      }
      return {
        ...plan,
        speed: te(`${prefix}.speed`) ? t(`${prefix}.speed`) : plan.speed,
        daily: te(`${prefix}.daily`) ? t(`${prefix}.daily`) : plan.daily,
        features,
      }
    }),
  )
}

export function useLocalizedAudiences() {
  const { t, te } = useI18n()

  return computed<AudienceSection[]>(() =>
    audienceSections.map((section) => {
      const prefix = `content.audiences.${section.id}`
      const highlights: string[] = []
      for (let i = 0; i < section.highlights.length; i++) {
        const key = `${prefix}.highlights.${i}`
        highlights.push(te(key) ? t(key) : section.highlights[i])
      }
      return {
        ...section,
        title: te(`${prefix}.title`) ? t(`${prefix}.title`) : section.title,
        subtitle: te(`${prefix}.subtitle`) ? t(`${prefix}.subtitle`) : section.subtitle,
        description: te(`${prefix}.description`) ? t(`${prefix}.description`) : section.description,
        highlights,
        imageAlt: te(`${prefix}.imageAlt`) ? t(`${prefix}.imageAlt`) : section.imageAlt,
        nodeType: te(`${prefix}.nodeType`) ? t(`${prefix}.nodeType`) : section.nodeType,
        cta: te(`${prefix}.cta`) ? t(`${prefix}.cta`) : section.cta,
      }
    }),
  )
}

export function useLocalizedNetworkStats() {
  const { t, te } = useI18n()

  return computed<NetworkStat[]>(() =>
    networkStats.map(stat => ({
      ...stat,
      label: te(`content.stats.${stat.id}.label`)
        ? t(`content.stats.${stat.id}.label`)
        : stat.label,
    })),
  )
}

export function useLocalizedFaq() {
  const { t, te } = useI18n()

  return computed(() =>
    defaultFaq.map((item) => ({
      id: item.id,
      question: te(`content.faq.${item.id}.question`)
        ? t(`content.faq.${item.id}.question`)
        : item.question,
      answer: te(`content.faq.${item.id}.answer`)
        ? t(`content.faq.${item.id}.answer`)
        : item.answer,
    })),
  )
}

export function useLocalizedWhyMesh() {
  const { t, te } = useI18n()

  return computed(() => {
    const items: Array<{ icon: string, title: string, description: string }> = []
    for (let i = 0; i < 6; i++) {
      const prefix = `content.why.${i}`
      if (!te(`${prefix}.title`)) break
      items.push({
        icon: t(`${prefix}.icon`),
        title: t(`${prefix}.title`),
        description: t(`${prefix}.description`),
      })
    }
    return items
  })
}

export function useLocalizedTrustBar() {
  const { t, te } = useI18n()

  return computed(() => {
    const items: Array<{ icon: string, label: string }> = []
    for (let i = 0; i < 4; i++) {
      const prefix = `content.trust.${i}`
      if (!te(`${prefix}.label`)) break
      items.push({
        icon: t(`${prefix}.icon`),
        label: t(`${prefix}.label`),
      })
    }
    return items
  })
}

export function useLocalizedCompareFeatures() {
  const { t, te } = useI18n()

  return computed(() => {
    const items: Array<{ label: string, values: string[] }> = []
    for (let i = 0; i < 6; i++) {
      const prefix = `content.compare.${i}`
      if (!te(`${prefix}.label`)) break
      const values: string[] = []
      for (let j = 0; j < 3; j++) {
        values.push(t(`${prefix}.values.${j}`))
      }
      items.push({
        label: t(`${prefix}.label`),
        values,
      })
    }
    return items
  })
}