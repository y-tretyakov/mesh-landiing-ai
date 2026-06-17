export interface CoverageZone {
  id: string
  nameUk: string
  nameRu: string
  keywords: string[]
}

export const coverageZones: CoverageZone[] = [
  { id: 'chuhuiv', nameUk: 'м. Чугуїв', nameRu: 'г. Чугуев', keywords: ['чугуїв', 'чугуев'] },
  { id: 'malynivka', nameUk: 'Малинівка', nameRu: 'Малиновка', keywords: ['малинівка', 'малиновка'] },
  { id: 'stara-pokrovka', nameUk: 'Стара Покровка', nameRu: 'Старая Покровка', keywords: ['стара покровка', 'старая покровка'] },
  { id: 'nova-pokrovka', nameUk: 'Нова Покровка', nameRu: 'Новая Покровка', keywords: ['нова покровка', 'новая покровка'] },
  { id: 'bashkyrivka', nameUk: 'Башкирівка', nameRu: 'Башкировка', keywords: ['башкирівка', 'башкировка', 'клугино-башкирівка'] },
  { id: 'korobochkyne', nameUk: 'Коробочкине', nameRu: 'Коробочкино', keywords: ['коробочкине', 'коробочкино'] },
  { id: 'vasyliv-khutir', nameUk: 'Василів Хутір', nameRu: 'Васильев Хутор', keywords: ['василів хутір', 'васильев хутор'] },
  { id: 'eskhar', nameUk: 'Есхар', nameRu: 'Эсхар', keywords: ['есхар', 'эсхар'] },
]