<script setup lang="ts">
const isDesktop = useMediaQuery('(min-width: 1024px)')
const { prefersReducedMotion } = useReducedMotion()

const showPlexus = computed(() => isDesktop.value && !prefersReducedMotion.value)
</script>

<template>
  <div
    v-if="showPlexus"
    class="pointer-events-none fixed inset-0 -z-10 hidden lg:block"
    aria-hidden="true"
  >
    <div class="absolute inset-0 bg-mesh-void/82 dark:bg-mesh-void/88" />
    <PlexusCanvas class="opacity-90" />
  </div>
</template>