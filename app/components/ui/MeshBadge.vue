<script setup lang="ts">
withDefaults(defineProps<{
  variant?: 'default' | 'accent' | 'success' | 'econom' | 'standart' | 'premium'
}>(), {
  variant: 'default',
})

const variants = {
  default: 'bg-mesh-accent/10 text-mesh-accent',
  accent: 'bg-mesh-accent/10 text-mesh-accent',
  success: 'bg-mesh-success/10 text-mesh-success',
  econom: 'bg-mesh-econom/10 text-mesh-econom',
  standart: 'bg-mesh-standart/10 text-mesh-standart',
  premium: 'bg-mesh-premium/10 text-mesh-premium',
}
</script>

<template>
  <span
    class="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide"
    :class="variants[variant]"
  >
    <slot />
  </span>
</template>