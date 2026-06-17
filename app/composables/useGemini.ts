export function useGemini() {
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function askGemini(prompt: string, type: 'tariff' | 'faq' = 'faq') {
    loading.value = true
    error.value = null

    try {
      const response = await $fetch<{ text: string }>('/api/gemini', {
        method: 'POST',
        body: { prompt, type },
      })
      return response.text
    }
    catch {
      error.value = 'Вибачте, виникла проблема зі з\'єднанням з AI-помічником. Спробуйте пізніше.'
      return error.value
    }
    finally {
      loading.value = false
    }
  }

  return { loading, error, askGemini }
}