import { calculateRecommendedTariff, type CalculatorInput, type CalculatorResult } from '~/utils/tariff-rules'

export function useTariffCalculator(initial?: Partial<CalculatorInput>) {
  const devices = ref(initial?.devices ?? 3)
  const users = ref(initial?.users ?? 2)
  const gaming = ref(initial?.gaming ?? false)
  const streaming4k = ref(initial?.streaming4k ?? false)
  const remoteWork = ref(initial?.remoteWork ?? false)

  const input = computed<CalculatorInput>(() => ({
    devices: devices.value,
    users: users.value,
    gaming: gaming.value,
    streaming4k: streaming4k.value,
    remoteWork: remoteWork.value,
  }))

  const result = computed<CalculatorResult>(() => calculateRecommendedTariff(input.value))

  return {
    devices,
    users,
    gaming,
    streaming4k,
    remoteWork,
    input,
    result,
  }
}