import { getDatabase } from '../utils/db'
import { checkAddressAvailability } from '../../app/utils/address'

interface LeadRequestBody {
  address: string
  phone?: string
  name?: string
  tariff_id?: string
  devices?: number
  notes?: string
  source?: string
}

export default defineEventHandler(async (event) => {
  const body = await readBody<LeadRequestBody>(event)
  const address = body?.address?.trim()

  if (!address) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Address is required',
    })
  }

  const isAvailable = checkAddressAvailability(address)
  const userAgent = getHeader(event, 'user-agent') || null

  const response = {
    success: true,
    isAvailable,
    message: isAvailable
      ? 'Чудові новини! Ваш будинок можна підключити.'
      : 'На жаль, за вашою адресою підключення поки недоступне.',
  }

  try {
    const db = getDatabase(event)

    await db
      .prepare(
        `INSERT INTO leads (address, phone, name, tariff_id, devices, notes, is_available, source, user_agent)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .bind(
        address,
        body.phone?.trim() || null,
        body.name?.trim() || null,
        body.tariff_id || null,
        body.devices ?? null,
        body.notes?.trim() || null,
        isAvailable ? 1 : 0,
        body.source || 'hero',
        userAgent,
      )
      .run()

    return response
  }
  catch (error) {
    if (error && typeof error === 'object' && 'statusCode' in error) {
      if (import.meta.dev && (error as { statusCode: number }).statusCode === 503) {
        console.warn('D1 unavailable in dev — returning address check without persistence')
        return response
      }
      throw error
    }

    console.error('Lead save error:', error)
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to save lead',
    })
  }
})