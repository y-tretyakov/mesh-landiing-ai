<script setup lang="ts">
const canvasRef = ref<HTMLCanvasElement | null>(null)
const isDesktop = useMediaQuery('(min-width: 1024px)')
const { prefersReducedMotion } = useReducedMotion()

interface Node {
  x: number
  y: number
  z: number
  vx: number
  vy: number
}

let nodes: Node[] = []
let animationId = 0
let resizeObserver: ResizeObserver | null = null

const FOV = 320

const createNodes = (w: number, h: number) => {
  const count = 48
  nodes = Array.from({ length: count }, () => ({
    x: (Math.random() - 0.5) * w,
    y: (Math.random() - 0.5) * h,
    z: Math.random() * FOV + 40,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.5) * 0.35,
  }))
}

const project = (node: Node, cx: number, cy: number) => {
  const scale = FOV / (FOV + node.z)
  return { x: cx + node.x * scale, y: cy + node.y * scale, scale }
}

const animate = () => {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const w = canvas.width
  const h = canvas.height
  const cx = w / 2
  const cy = h / 2
  const isDark = document.documentElement.classList.contains('dark')
  const dotColor = isDark ? 'rgba(251, 146, 60, 0.9)' : 'rgba(194, 65, 12, 0.85)'
  const lineColor = isDark ? 'rgba(251, 146, 60, 0.15)' : 'rgba(194, 65, 12, 0.18)'

  ctx.clearRect(0, 0, w, h)

  for (const node of nodes) {
    node.x += node.vx
    node.y += node.vy
    if (Math.abs(node.x) > w * 0.6) node.vx *= -1
    if (Math.abs(node.y) > h * 0.6) node.vy *= -1
  }

  const projected = nodes.map(n => ({ node: n, ...project(n, cx, cy) }))

  for (let i = 0; i < projected.length; i++) {
    for (let j = i + 1; j < projected.length; j++) {
      const a = projected[i]
      const b = projected[j]
      const dx = a.x - b.x
      const dy = a.y - b.y
      const dist = Math.sqrt(dx * dx + dy * dy)
      if (dist < 120) {
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.strokeStyle = lineColor
        ctx.lineWidth = (1 - dist / 120) * 1.2
        ctx.stroke()
      }
    }
  }

  for (const p of projected) {
    const r = Math.max(1.5, p.scale * 3)
    ctx.beginPath()
    ctx.arc(p.x, p.y, r, 0, Math.PI * 2)
    ctx.fillStyle = dotColor
    ctx.fill()
  }

  animationId = requestAnimationFrame(animate)
}

const start = () => {
  if (!isDesktop.value || prefersReducedMotion.value) return
  cancelAnimationFrame(animationId)
  animate()
}

const stop = () => cancelAnimationFrame(animationId)

onMounted(() => {
  const canvas = canvasRef.value
  if (!canvas?.parentElement) return

  const resize = () => {
    const rect = canvas.parentElement!.getBoundingClientRect()
    canvas.width = rect.width
    canvas.height = rect.height
    createNodes(rect.width, rect.height)
  }

  resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(canvas.parentElement)
  resize()

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop()
    else start()
  })

  watch([isDesktop, prefersReducedMotion], ([desktop, reduced]) => {
    if (desktop && !reduced) start()
    else stop()
  }, { immediate: true })
})

onUnmounted(() => {
  stop()
  resizeObserver?.disconnect()
})
</script>

<template>
  <canvas
    ref="canvasRef"
    class="pointer-events-none absolute inset-0 h-full w-full opacity-60"
    aria-hidden="true"
  />
</template>