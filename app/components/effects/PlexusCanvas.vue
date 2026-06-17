<script setup lang="ts">
const props = withDefaults(defineProps<{
  particleColorLight?: string
  lineColorLight?: string
  particleColorDark?: string
  lineColorDark?: string
  connectionDistance?: number
}>(), {
  particleColorLight: 'rgba(194, 65, 12, 0.8)',
  lineColorLight: 'rgba(194, 65, 12, 0.26)',
  particleColorDark: 'rgba(251, 146, 60, 0.75)',
  lineColorDark: 'rgba(251, 146, 60, 0.22)',
  connectionDistance: 160,
})

const canvasRef = ref<HTMLCanvasElement | null>(null)
const isDesktop = useMediaQuery('(min-width: 1024px)')
const { prefersReducedMotion } = useReducedMotion()

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
}

let particles: Particle[] = []
let animationId = 0
let resizeObserver: ResizeObserver | null = null


const createParticles = (width: number, height: number) => {
  const count = Math.min(90, Math.floor((width * height) / 14000))
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.45,
    vy: (Math.random() - 0.5) * 0.45,
    radius: Math.random() * 1.8 + 0.8,
  }))
}

const getColors = () => {
  const isDark = document.documentElement.classList.contains('dark')
  return {
    particle: isDark ? props.particleColorDark : props.particleColorLight,
    line: isDark ? props.lineColorDark : props.lineColorLight,
  }
}

const animate = () => {
  const canvas = canvasRef.value
  if (!canvas) return

  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const { particle: particleColor, line: lineColor } = getColors()
  const maxDist = props.connectionDistance

  ctx.clearRect(0, 0, canvas.width, canvas.height)

  for (let i = 0; i < particles.length; i++) {
    const p1 = particles[i]
    p1.x += p1.vx
    p1.y += p1.vy

    if (p1.x < 0 || p1.x > canvas.width) p1.vx *= -1
    if (p1.y < 0 || p1.y > canvas.height) p1.vy *= -1

    ctx.beginPath()
    ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2)
    ctx.fillStyle = particleColor
    ctx.fill()

    for (let j = i + 1; j < particles.length; j++) {
      const p2 = particles[j]
      const dx = p1.x - p2.x
      const dy = p1.y - p2.y
      const dist = Math.sqrt(dx * dx + dy * dy)

      if (dist < maxDist) {
        ctx.beginPath()
        ctx.moveTo(p1.x, p1.y)
        ctx.lineTo(p2.x, p2.y)
        ctx.strokeStyle = lineColor
        ctx.lineWidth = 1 - dist / maxDist
        ctx.stroke()
      }
    }
  }

  animationId = requestAnimationFrame(animate)
}

const start = () => {
  if (!isDesktop.value || prefersReducedMotion.value) return
  cancelAnimationFrame(animationId)
  animate()
}

const stop = () => {
  cancelAnimationFrame(animationId)
}

const onVisibilityChange = () => {
  if (document.hidden) stop()
  else start()
}

onMounted(() => {
  const canvas = canvasRef.value
  if (!canvas?.parentElement) return

  const resize = () => {
    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight
    createParticles(canvas.width, canvas.height)
  }

  resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(canvas.parentElement)
  resize()

  document.addEventListener('visibilitychange', onVisibilityChange)
  watch([isDesktop, prefersReducedMotion], ([desktop, reduced]) => {
    if (desktop && !reduced) start()
    else stop()
  }, { immediate: true })
})

onUnmounted(() => {
  stop()
  resizeObserver?.disconnect()
  document.removeEventListener('visibilitychange', onVisibilityChange)
})
</script>

<template>
  <canvas
    ref="canvasRef"
    class="pointer-events-none absolute inset-0 h-full w-full"
    aria-hidden="true"
  />
</template>