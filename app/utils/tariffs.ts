export interface TariffPlan {
  id: string
  name: string
  price: number
  speed: string
  daily: string
  accent: 'econom' | 'standart' | 'premium'
  features: string[]
  recommended?: boolean
}

export const tariffPlans: TariffPlan[] = [
  {
    id: 'econom',
    name: 'Econom',
    price: 270,
    speed: 'до 10 Mb/s',
    daily: '9 грн/день',
    accent: 'econom',
    features: ['Необмежений трафік', 'Базовий перегляд сайтів', 'Пошта та соцмережі'],
  },
  {
    id: 'standart',
    name: 'Standart',
    price: 330,
    speed: 'до 200 Mb/s',
    daily: '11 грн/день',
    accent: 'standart',
    recommended: true,
    features: ['Необмежений трафік', 'Онлайн-ігри та стрімінг', 'Wi-Fi роутер в оренду'],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 360,
    speed: 'до 1 Gb/s',
    daily: '12 грн/день',
    accent: 'premium',
    features: ['Необмежений трафік', '4K на всіх пристроях', 'Максимальна швидкість GPON'],
  },
]

export const tariffInfoText = `
- Тариф "Економ": 270 грн/міс, швидкість до 10 Mb/s. Ідеально для базового перегляду сайтів та пошти.
- Тариф "Стандарт": 330 грн/міс, швидкість до 200 Mb/s. Підходить для роботи, онлайн-ігор та стрімінгу у високій якості.
- Тариф "Преміум": 360 грн/міс, швидкість до 1 Gb/s. Найкращий вибір для професіоналів, великих сімей та найвимогливіших завдань.
`