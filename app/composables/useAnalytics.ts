type AnalyticsPayload = Record<string, string | number | boolean | null | undefined>

const SESSION_KEY = 'mesh_session_id'

function getSessionId(): string {
  if (!import.meta.client) return 'ssr'
  let id = localStorage.getItem(SESSION_KEY)
  if (!id) {
    id = crypto.randomUUID()
    localStorage.setItem(SESSION_KEY, id)
  }
  return id
}

export function useAnalytics() {
  const abVariant = useCookie<string | null>('mesh_hero_ab')

  function track(event: string, payload: AnalyticsPayload = {}) {
    if (!import.meta.client) return

    const body = {
      event,
      session_id: getSessionId(),
      ab_variant: abVariant.value || null,
      page: window.location.pathname,
      payload,
    }

    $fetch('/api/analytics', {
      method: 'POST',
      body,
    }).catch(() => {})
  }

  return { track }
}