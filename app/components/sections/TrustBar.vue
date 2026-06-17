<script setup lang="ts">
const items = useLocalizedTrustBar()
</script>

<template>
  <section class="border-y border-[var(--mesh-border)] bg-mesh-surface/50">
    <div class="mesh-container py-6">
      <ul class="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
        <li
          v-for="(item, i) in items"
          :key="item.label"
          class="flex items-center gap-3 reveal reveal-up"
          :style="{ '--reveal-delay': `${i * 80}ms` }"
        >
          <span class="text-xl sm:text-2xl" aria-hidden="true">{{ item.icon }}</span>
          <span class="text-xs font-semibold text-mesh-text-primary sm:text-sm">{{ item.label }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>