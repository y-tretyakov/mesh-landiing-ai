import { tariffInfoText } from '../../app/utils/tariffs'
import { checkRateLimit } from '../utils/rate-limit'

interface GeminiRequestBody {
  prompt: string
  type?: 'tariff' | 'faq'
}

const tariffSystemPrompt = `Ти — AI-помічник інтернет-провайдера MESH (м. Чугуїв, Харківська обл.).
Відповідай українською мовою, коротко та по суті. Рекомендуй один із тарифів на основі потреб користувача.

Доступні тарифи:
${tariffInfoText}

Формат відповіді: коротка рекомендація + чому саме цей тариф + ціна.`

const faqSystemPrompt = `Ти — AI-помічник інтернет-провайдера MESH (м. Чугуїв, Харківська обл.).
Відповідай українською мовою на питання про підключення, тарифи, обладнання та оплату.
Якщо не знаєш відповіді — запропонуй зателефонувати: +38 (096) 686-04-28.`

export default defineEventHandler(async (event) => {
  const ip = getRequestIP(event, { xForwardedFor: true }) || 'unknown'
  if (!checkRateLimit(`gemini:${ip}`, 20, 3600000)) {
    throw createError({
      statusCode: 429,
      statusMessage: 'Too many requests. Please try again later.',
    })
  }

  const config = useRuntimeConfig(event)
  const apiKey = config.geminiApiKey

  if (!apiKey) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Gemini API key is not configured',
    })
  }

  const body = await readBody<GeminiRequestBody>(event)

  if (!body?.prompt?.trim()) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Prompt is required',
    })
  }

  const systemPrompt = body.type === 'tariff' ? tariffSystemPrompt : faqSystemPrompt
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`

  const payload = {
    contents: [
      {
        parts: [{ text: `${systemPrompt}\n\nЗапит користувача: ${body.prompt.trim()}` }],
      },
    ],
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 1024,
    },
  }

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error('Gemini API error:', response.status, errorText)
      throw createError({
        statusCode: response.status,
        statusMessage: 'Gemini API request failed',
      })
    }

    const result = await response.json()
    const text = result?.candidates?.[0]?.content?.parts?.[0]?.text

    if (!text) {
      throw createError({
        statusCode: 502,
        statusMessage: 'Unexpected Gemini API response',
      })
    }

    return { text }
  }
  catch (error) {
    if (error && typeof error === 'object' && 'statusCode' in error) {
      throw error
    }

    console.error('Gemini proxy error:', error)
    throw createError({
      statusCode: 502,
      statusMessage: 'Failed to connect to Gemini API',
    })
  }
})