import type { H3Event } from 'h3'

export interface LeadRecord {
  id: number
  address: string
  phone: string | null
  name: string | null
  tariff_id: string | null
  devices: number | null
  notes: string | null
  is_available: number
  source: string
  user_agent: string | null
  created_at: string
}

export function getDatabase(event: H3Event) {
  const db = event.context.cloudflare?.env?.DB
  if (!db) {
    throw createError({
      statusCode: 503,
      statusMessage: 'Database binding is not available',
    })
  }
  return db as D1Database
}