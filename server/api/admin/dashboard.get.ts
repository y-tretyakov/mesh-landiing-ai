import { getDatabase } from '../../utils/db'
import { requireAdmin } from '../../utils/admin-auth'

export default defineEventHandler(async (event) => {
  requireAdmin(event)

  try {
    const db = getDatabase(event)

    const leads = await db
      .prepare('SELECT * FROM leads ORDER BY created_at DESC LIMIT 50')
      .all()

    const funnel = await db
      .prepare(
        `SELECT event, COUNT(*) as count
         FROM analytics_events
         WHERE event IN ('hero_ab_impression', 'hero_ab_click', 'connect_submit', 'speed_test_complete')
         GROUP BY event`,
      )
      .all()

    const recentEvents = await db
      .prepare('SELECT * FROM analytics_events ORDER BY created_at DESC LIMIT 30')
      .all()

    return {
      leads: leads.results ?? [],
      funnel: funnel.results ?? [],
      recentEvents: recentEvents.results ?? [],
    }
  }
  catch (error) {
    if (error && typeof error === 'object' && 'statusCode' in error) {
      throw error
    }

    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to load dashboard',
    })
  }
})