export function useAddressCheck() {
  const loading = ref(false)
  const result = ref<{ isAvailable: boolean, message: string } | null>(null)
  const error = ref<string | null>(null)

  async function checkAddress(address: string, extra?: {
    phone?: string
    name?: string
    tariff_id?: string
    source?: string
    notes?: string
  }) {
    loading.value = true
    error.value = null
    result.value = null

    try {
      const response = await $fetch<{ success: boolean, isAvailable: boolean, message: string }>('/api/leads', {
        method: 'POST',
        body: { address, ...extra },
      })
      result.value = { isAvailable: response.isAvailable, message: response.message }
      return response
    }
    catch {
      error.value = 'Не вдалося перевірити адресу. Спробуйте пізніше.'
      return null
    }
    finally {
      loading.value = false
    }
  }

  function reset() {
    result.value = null
    error.value = null
  }

  return { loading, result, error, checkAddress, reset }
}