<script setup lang="ts">
defineProps<{
  modelValue: string
  placeholder?: string
  type?: string
  id?: string
  label?: string
  error?: string
  disabled?: boolean
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<template>
  <div class="w-full">
    <label v-if="label" :for="id" class="mb-2 block text-sm font-medium text-mesh-text-primary">
      {{ label }}
    </label>
    <input
      :id="id"
      :type="type || 'text'"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      class="h-12 w-full rounded-mesh border border-[var(--mesh-border)] bg-mesh-surface px-4 text-base text-mesh-text-primary placeholder:text-mesh-text-secondary/60 transition-colors focus:border-mesh-accent focus:outline-none focus:ring-2 focus:ring-mesh-accent/20 disabled:opacity-50"
      @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    >
    <p v-if="error" class="mt-2 text-sm text-red-500" role="alert">
      {{ error }}
    </p>
  </div>
</template>