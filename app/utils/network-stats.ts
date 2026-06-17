export interface NetworkStat {
  id: string
  value: number
  suffix: string
  label: string
  prefix?: string
}

export const networkStats: NetworkStat[] = [
  { id: 'uptime', value: 99.9, suffix: '%', label: 'Uptime мережі' },
  { id: 'speed', value: 1000, suffix: ' Mb/s', label: 'Макс. швидкість' },
  { id: 'ping', value: 1, suffix: ' мс', label: 'Пінг у локальній мережі' },
  { id: 'support', value: 24, suffix: '/7', label: 'Технічна підтримка' },
]