export function useMediaQuery(query: string) {
  const matches = ref(false)

  onMounted(() => {
    const mq = window.matchMedia(query)
    matches.value = mq.matches
    const onChange = (e: MediaQueryListEvent) => { matches.value = e.matches }
    mq.addEventListener('change', onChange)
    onUnmounted(() => mq.removeEventListener('change', onChange))
  })

  return matches
}