<script setup lang="ts">
const stats = useLocalizedNetworkStats()
</script>

<template>
  <section class="mesh-section scroll-parallax-section">
    <div class="mesh-container">
      <div class="grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-12">
        <div
          v-for="(stat, i) in stats"
          :key="stat.id"
          class="reveal reveal-up"
          :style="{ '--reveal-delay': `${i * 100}ms` }"
        >
          <StatCounter
            :value="stat.value"
            :suffix="stat.suffix"
            :prefix="stat.prefix"
            :label="stat.label"
            :decimals="stat.id === 'uptime' ? 1 : 0"
          />
        </div>
      </div>
    </div>
  </section>
</template>