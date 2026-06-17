export function useScrollReveal() {
  let observer: IntersectionObserver | null = null
  let mutationObserver: MutationObserver | null = null

  const setRevealState = (el: Element, visible: boolean) => {
    el.setAttribute('data-reveal-state', visible ? 'visible' : 'hidden')
    el.classList.toggle('visible', visible)
  }

  const observe = () => {
    if (!import.meta.client) return

    observer?.disconnect()

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setRevealState(entry.target, entry.isIntersecting)
        })
      },
      {
        threshold: [0, 0.08, 0.18, 0.32, 0.5],
        rootMargin: '0px 0px -6% 0px',
      },
    )

    document.querySelectorAll('.reveal').forEach((el) => {
      if (!el.hasAttribute('data-reveal-state')) {
        setRevealState(el, false)
      }
      observer?.observe(el)
    })
  }

  onMounted(async () => {
    await nextTick()
    observe()

    window.addEventListener('resize', observe, { passive: true })

    mutationObserver = new MutationObserver(() => {
      observe()
    })
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    })
  })

  onUnmounted(() => {
    observer?.disconnect()
    mutationObserver?.disconnect()
    window.removeEventListener('resize', observe)
  })

  return { observe }
}