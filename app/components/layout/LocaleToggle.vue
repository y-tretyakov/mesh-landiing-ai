<script setup lang="ts">
const { locale, locales, setLocale } = useI18n()

const labels: Record<string, string> = {
  uk: 'UA',
  ru: 'RU',
  en: 'EN',
}

const options = computed(() =>
  locales.value.map(l => ({
    code: l.code,
    name: labels[l.code] ?? l.code.toUpperCase(),
  })),
)
</script>

<template>
  <div class="flex rounded-mesh border border-[var(--mesh-border)] p-0.5" role="group" aria-label="Language">
    <button
      v-for="opt in options"
      :key="opt.code"
      type="button"
      class="min-h-[36px] min-w-[36px] rounded-[10px] px-1.5 text-xs font-bold transition-colors sm:min-w-[40px] sm:px-2"
      :class="locale === opt.code ? 'bg-mesh-accent text-white' : 'text-mesh-text-secondary hover:text-mesh-accent'"
      @click="setLocale(opt.code)"
    >
      {{ opt.name }}
    </button>
  </div>
</template>