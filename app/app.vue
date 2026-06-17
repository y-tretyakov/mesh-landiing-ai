<script setup lang="ts">
const { initTheme } = useTheme()
useScrollReveal()

onMounted(() => {
  initTheme()
})
</script>

<template>
  <div class="min-h-[100dvh]">
    <a href="#main-content" class="skip-link">{{ $t('common.skipToContent') }}</a>
    <NuxtPage />
  </div>
</template>