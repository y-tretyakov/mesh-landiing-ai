import { getDatabase } from '../utils/db'

interface AnalyticsBody {
  event: string
  payload?: Record<string, unknown>
  session_id?: string
  ab_variant?: string | null
  page?: string
}

export default defineEventHandler(async (event) => {
  const body = await readBody<AnalyticsBody>(event)

  if (!body?.event?.trim()) {
    throw createError({ statusCode: 400, statusMessage: 'Event is required' })
  }

  try {
    const db = getDatabase(event)

    await db
      .prepare(
        `INSERT INTO analytics_events (event, payload, session_id, ab_variant, page)
         VALUES (?, ?, ?, ?, ?)`,
      )
      .bind(
        body.event.trim(),
        body.payload ? JSON.stringify(body.payload) : null,
        body.session_id || null,
        body.ab_variant || null,
        body.page || null,
      )
      .run()

    return { success: true }
  }
  catch (error) {
    if (error && typeof error === 'object' && 'statusCode' in error) {
      if (import.meta.dev && (error as { statusCode: number }).statusCode === 503) {
        return { success: true, persisted: false }
      }
      throw error
    }

    console.error('Analytics save error:', error)
    return { success: true, persisted: false }
  }
})