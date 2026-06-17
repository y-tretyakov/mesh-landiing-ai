export interface Review {
  id: string
  author: string
  district: string
  tariffId: string
  rating: number
  text: string
}

export const reviews: Review[] = [
  {
    id: '1',
    author: 'Олександр К.',
    district: 'м. Чугуїв',
    tariffId: 'premium',
    rating: 5,
    text: 'Перейшов на Premium для ігор — пінг стабільний, лагів немає. Підключили за 2 дні, все чітко.',
  },
  {
    id: '2',
    author: 'Марина В.',
    district: 'Нова Покровка',
    tariffId: 'standart',
    rating: 5,
    text: 'Вся сім\'я одночасно дивиться 4K і ніхто не скаржиться. Роутер в оренду — зручно.',
  },
  {
    id: '3',
    author: 'Дмитро П.',
    district: 'м. Чугуїв',
    tariffId: 'standart',
    rating: 4,
    text: 'Працюю з дому, Zoom не зависає. Підтримка відповідає швидко, рекомендую.',
  },
  {
    id: '4',
    author: 'Ірина С.',
    district: 'Малинівка',
    tariffId: 'econom',
    rating: 5,
    text: 'Для базових потреб Econom цілком вистачає. Ціна адекватна, інтернет стабільний.',
  },
  {
    id: '5',
    author: 'Андрій М.',
    district: 'Есхар',
    tariffId: 'premium',
    rating: 5,
    text: 'Гігабіт реальний — перевірив speedtest. MESH — найкращий провайдер в районі.',
  },
  {
    id: '6',
    author: 'Тетяна Л.',
    district: 'Стара Покровка',
    tariffId: 'standart',
    rating: 5,
    text: 'Підключення без проблем, майстер приїхав вчасно. Оплата через кабінет — зручно.',
  },
]