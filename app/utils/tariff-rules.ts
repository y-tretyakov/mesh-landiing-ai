import type { TariffPlan } from './tariffs'
import { tariffPlans } from './tariffs'

export interface CalculatorInput {
  devices: number
  gaming: boolean
  streaming4k: boolean
  remoteWork: boolean
  users: number
}

export interface CalculatorResult {
  plan: TariffPlan
  reasonKey: 'high' | 'mid' | 'low'
}

export function calculateRecommendedTariff(input: CalculatorInput): CalculatorResult {
  let score = 0

  if (input.gaming) score += 3
  if (input.streaming4k) score += 2
  if (input.remoteWork) score += 2
  if (input.devices >= 5) score += 2
  else if (input.devices >= 3) score += 1
  if (input.users >= 4) score += 1

  if (score >= 6) {
    return {
      plan: tariffPlans.find(p => p.id === 'premium')!,
      reasonKey: 'high',
    }
  }

  if (score >= 2) {
    return {
      plan: tariffPlans.find(p => p.id === 'standart')!,
      reasonKey: 'mid',
    }
  }

  return {
    plan: tariffPlans.find(p => p.id === 'econom')!,
    reasonKey: 'low',
  }
}