import type { H3Event } from 'h3'

export function requireAdmin(event: H3Event) {
  const config = useRuntimeConfig(event)
  const secret = config.adminSecret

  if (!secret) {
    throw createError({
      statusCode: 503,
      statusMessage: 'Admin is not configured',
    })
  }

  const auth = getHeader(event, 'authorization')
  const token = auth?.startsWith('Bearer ') ? auth.slice(7) : getQuery(event).token

  if (token !== secret) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Unauthorized',
    })
  }
}