<script setup lang="ts">
withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'ghost' | 'warm'
  size?: 'sm' | 'md' | 'lg'
  type?: 'button' | 'submit'
  disabled?: boolean
  loading?: boolean
  href?: string
  external?: boolean
}>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  disabled: false,
  loading: false,
})

const variants = {
  primary: 'bg-mesh-accent text-white hover:brightness-110 shadow-mesh-glow',
  secondary: 'mesh-glass text-mesh-text-primary hover:border-mesh-accent/40',
  ghost: 'text-mesh-text-secondary hover:text-mesh-accent hover:bg-mesh-accent/5',
  warm: 'bg-mesh-warm text-white hover:brightness-110 shadow-mesh-glow',
}

const sizes = {
  sm: 'h-10 px-4 text-sm gap-1.5',
  md: 'h-12 px-6 text-sm sm:text-base gap-2',
  lg: 'h-14 px-8 text-base gap-2',
}
</script>

<template>
  <component
    :is="href ? (external ? 'a' : 'NuxtLink') : 'button'"
    :to="href && !external ? href : undefined"
    :href="href && external ? href : undefined"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener noreferrer' : undefined"
    :type="href ? undefined : type"
    :disabled="disabled || loading"
    class="mesh-btn inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-mesh font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mesh-accent disabled:cursor-not-allowed disabled:opacity-50"
    :class="[variants[variant], sizes[size]]"
  >
    <span v-if="loading" class="mesh-loader !mx-0 !h-4 !w-4" />
    <slot />
  </component>
</template>

<style scoped>
.mesh-btn {
  transition:
    transform 0.32s var(--ease-ui-out),
    box-shadow 0.32s var(--ease-ui-out),
    filter 0.28s var(--ease-ui-out);
}
.mesh-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  transition-timing-function: var(--ease-ui-in);
}
.mesh-btn:active:not(:disabled) {
  transform: translateY(0) scale(0.98);
  transition-duration: 0.12s;
  transition-timing-function: var(--ease-reveal-out);
}
</style>