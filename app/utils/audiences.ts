export interface AudienceSection {
  id: string
  title: string
  subtitle: string
  description: string
  highlights: string[]
  image: string
  imageAlt: string
  nodeType: string
  cta: string
  tariffId: string
}

export const audienceSections: AudienceSection[] = [
  {
    id: 'youth',
    title: 'Для геймерів та стрімерів',
    subtitle: 'Мінімальний пінг — максимум перемог',
    description: 'Грай онлайн без лагів, стріми без буферизації та завантажуй патчі за секунди. MESH дає стабільний канал, коли кожна мілісекунда вирішує результат матчу.',
    highlights: [
      'Пінг від 1 мс у локальній мережі',
      'До 1 Гбіт/с для competitive-ігор',
      'Стабільність 24/7 без просідань',
    ],
    image: '/images/audience-youth-gaming.jpg',
    imageAlt: 'Молодий геймер грає онлайн з низьким пінгом',
    nodeType: 'Low-Latency Node',
    cta: 'Тариф для геймерів',
    tariffId: 'premium',
  },
  {
    id: 'family',
    title: 'Для сім\'ї та дому',
    subtitle: '4K-стрімінг на всіх екранах одночасно',
    description: 'Фільми, мультфільми та серіали у високій якості — навіть коли хтось у відеодзвінку, а хтось грає онлайн. Один тариф на всю родину без черг і конфліктів.',
    highlights: [
      'Кілька пристроїв без втрати швидкості',
      '4K Netflix, YouTube та Disney+',
      'Wi-Fi роутер в оренду',
    ],
    image: '/images/audience-family-streaming.jpg',
    imageAlt: 'Сім\'я дивиться стрімінг у 4K на великому телевізорі',
    nodeType: 'Multi-Device Hub',
    cta: 'Сімейний тариф',
    tariffId: 'standart',
  },
  {
    id: 'business',
    title: 'Для бізнесу та remote',
    subtitle: 'Відеодзвінки без збоїв, файли — миттєво',
    description: 'Працюйте з дому чи офісу з впевненістю: стабільні Zoom/Teams, швидка синхронізація хмарних сервісів і надійне з\'єднання для клієнтів та команди.',
    highlights: [
      'Симетричний канал для відеоконференцій',
      'Пріоритетна підтримка',
      'Гігабіт для великих файлів',
    ],
    image: '/images/audience-business-remote.jpg',
    imageAlt: 'Професіонал працює віддалено через відеодзвінок',
    nodeType: 'Priority Channel',
    cta: 'Тариф для роботи',
    tariffId: 'standart',
  },
]