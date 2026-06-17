<script setup lang="ts">
const props = defineProps<{
  value: number
  suffix?: string
  prefix?: string
  label: string
  decimals?: number
}>()

const displayValue = ref(0)
const { prefersReducedMotion } = useReducedMotion()

onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced || prefersReducedMotion.value) {
    displayValue.value = props.value
    return
  }

  const duration = 1500
  const start = performance.now()
  const animate = (now: number) => {
    const progress = Math.min((now - start) / duration, 1)
    const eased = 1 - (1 - progress) ** 3
    displayValue.value = props.value * eased
    if (progress < 1) requestAnimationFrame(animate)
  }
  requestAnimationFrame(animate)
})
</script>

<template>
  <div class="text-center">
    <div class="font-mono text-3xl font-medium text-mesh-accent sm:text-4xl lg:text-5xl">
      <span v-if="prefix">{{ prefix }}</span>{{ decimals ? displayValue.toFixed(decimals) : Math.round(displayValue) }}<span v-if="suffix">{{ suffix }}</span>
    </div>
    <div class="mt-2 text-sm text-mesh-text-secondary">
      {{ label }}
    </div>
  </div>
</template>