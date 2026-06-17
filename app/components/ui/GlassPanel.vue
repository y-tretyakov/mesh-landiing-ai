<script setup lang="ts">
withDefaults(defineProps<{
  padding?: 'sm' | 'md' | 'lg'
}>(), {
  padding: 'md',
})

const paddings = {
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
}
</script>

<template>
  <div
    class="mesh-glass rounded-mesh-lg shadow-mesh"
    :class="paddings[padding]"
  >
    <slot />
  </div>
</template>