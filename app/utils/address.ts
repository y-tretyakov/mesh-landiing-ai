const availableLocations = [
  ['малинівка', 'малиновка'],
  ['стара покровка', 'старая покровка'],
  ['нова покровка', 'новая покровка'],
  ['башкирівка', 'башкировка', 'клугино-башкирівка', 'клугино-башкировка'],
  ['коробочкине', 'коробочкино'],
  ['василів хутір', 'васильев хутор', 'василий хутор'],
  ['есхар', 'эсхар'],
  ['чугуїв', 'чугуев'],
]

export function checkAddressAvailability(address: string): boolean {
  const normalized = address.trim().toLowerCase()
  if (!normalized) return false

  return availableLocations.some(locationGroup =>
    locationGroup.some(variant => normalized.includes(variant)),
  )
}