export type HeroAbVariant = 'check' | 'connect'

export function useHeroAbTest() {
  const { t } = useI18n()
  const { track } = useAnalytics()
  const variant = useCookie<HeroAbVariant>('mesh_hero_ab', {
    maxAge: 60 * 60 * 24 * 30,
    sameSite: 'lax',
  })

  if (import.meta.client && !variant.value) {
    variant.value = Math.random() < 0.5 ? 'check' : 'connect'
  }

  const ctaLabel = computed(() =>
    variant.value === 'connect' ? t('hero.ctaConnect') : t('hero.check'),
  )

  onMounted(() => {
    if (variant.value) {
      track('hero_ab_impression', { variant: variant.value })
    }
  })

  function trackCtaClick() {
    track('hero_ab_click', { variant: variant.value || 'check' })
  }

  return { variant, ctaLabel, trackCtaClick }
}