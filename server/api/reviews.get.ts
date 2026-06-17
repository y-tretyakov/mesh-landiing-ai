import { reviews as staticReviews } from '../../app/utils/reviews'
import { getDatabase } from '../utils/db'

export default defineEventHandler(async (event) => {
  try {
    const db = getDatabase(event)
    const result = await db
      .prepare('SELECT * FROM reviews WHERE is_published = 1 ORDER BY id ASC')
      .all()

    if (result.results?.length) {
      return { reviews: result.results }
    }
  }
  catch {
    // D1 unavailable — fallback to static
  }

  return { reviews: staticReviews }
})