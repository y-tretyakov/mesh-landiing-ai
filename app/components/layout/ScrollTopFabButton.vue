<script setup lang="ts">
const props = defineProps<{
  progress: number
}>()

const emit = defineEmits<{
  click: []
}>()

const { t } = useI18n()

const RING_R = 20
const RING_C = 2 * Math.PI * RING_R

const progressOffset = computed(() => RING_C * (1 - props.progress))
</script>

<template>
  <button
    type="button"
    class="fab-btn fab-btn--scroll"
    :aria-label="t('common.scrollToTop')"
    @click="emit('click')"
  >
    <svg class="fab-progress" viewBox="0 0 48 48" aria-hidden="true">
      <circle
        cx="24"
        cy="24"
        :r="RING_R"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        class="fab-progress__track"
      />
      <circle
        cx="24"
        cy="24"
        :r="RING_R"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        stroke-linecap="round"
        class="fab-progress__bar"
        :stroke-dasharray="RING_C"
        :stroke-dashoffset="progressOffset"
        transform="rotate(-90 24 24)"
      />
    </svg>
    <svg class="fab-btn__icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7" />
    </svg>
  </button>
</template>

<style scoped>
.fab-btn {
  @apply relative flex h-12 w-12 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mesh-accent sm:h-14 sm:w-14;
}

.fab-btn--scroll {
  @apply bg-mesh-accent text-white shadow-mesh-glow;
}

.fab-progress {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.fab-progress__track {
  opacity: 0.3;
}

.fab-progress__bar {
  opacity: 0.95;
}

.fab-btn__icon {
  @apply relative z-[1] h-5 w-5 sm:h-6 sm:w-6;
}
</style>