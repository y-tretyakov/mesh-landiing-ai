<script setup lang="ts">
withDefaults(defineProps<{
  padding?: 'sm' | 'md' | 'lg'
  hover?: boolean
  tag?: string
}>(), {
  padding: 'md',
  hover: false,
  tag: 'div',
})

const paddings = {
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
}
</script>

<template>
  <component
    :is="tag"
    class="rounded-mesh-xl border border-[var(--mesh-border)] bg-mesh-surface shadow-mesh"
    :class="[paddings[padding], hover ? 'mesh-card-hover' : '']"
  >
    <slot />
  </component>
</template>

<style scoped>
.mesh-card-hover {
  transition:
    transform 0.4s var(--ease-ui-out),
    box-shadow 0.4s var(--ease-ui-out);
}
.mesh-card-hover:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 40px var(--mesh-shadow-lg);
  transition-timing-function: var(--ease-ui-in);
}
</style>