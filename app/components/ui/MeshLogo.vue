<script setup lang="ts">
const props = withDefaults(defineProps<{
  size?: 'sm' | 'md' | 'lg'
}>(), {
  size: 'md',
})

const sizeClass = computed(() => ({
  sm: 'h-8',
  md: 'h-10',
  lg: 'h-14',
}[props.size]))
</script>

<template>
  <svg
    viewBox="0 0 500 500"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    :class="[sizeClass, 'w-auto']"
    aria-hidden="true"
  >
    <path
      d="M116 439.999L116 105.999L186 173.385"
      stroke="#F99F30"
      stroke-width="45"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M384 52.9999L384 387L314 319.614"
      stroke="#3D9242"
      stroke-width="45"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M296.652,243.317L116.317,441.348"
      stroke="#E3373E"
      stroke-width="45"
      stroke-linecap="round"
    />
    <path
      d="M230.99 215.659L383.659 54.0092"
      stroke="#3AB09B"
      stroke-width="45"
      stroke-linecap="round"
    />
  </svg>
</template>