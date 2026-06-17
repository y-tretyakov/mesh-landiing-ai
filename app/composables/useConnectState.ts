export function useConnectState() {
  const address = useState<string>('connect-address', () => '')
  const tariffId = useState<string>('connect-tariff', () => 'standart')
  const isAvailable = useState<boolean | null>('connect-available', () => null)

  function setFromHero(addr: string, available: boolean) {
    address.value = addr
    isAvailable.value = available
  }

  function setTariff(id: string) {
    tariffId.value = id
  }

  function scrollToConnect() {
    if (import.meta.client) {
      document.getElementById('connect')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return { address, tariffId, isAvailable, setFromHero, setTariff, scrollToConnect }
}