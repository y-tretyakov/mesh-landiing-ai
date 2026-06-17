<script setup lang="ts">
import { marked } from 'marked'

withDefaults(defineProps<{
  showHeader?: boolean
}>(), {
  showHeader: true,
})

const { t } = useI18n()
const mode = ref<'tariff' | 'faq'>('tariff')
const prompt = ref('')
const response = ref('')
const validationError = ref('')
const { loading, askGemini } = useGemini()

const renderedResponse = computed(() => {
  if (!response.value) return ''
  return marked.parse(response.value, { async: false }) as string
})

async function submit() {
  validationError.value = ''
  response.value = ''

  if (!prompt.value.trim()) {
    validationError.value = mode.value === 'tariff'
      ? t('ai.tariffValidation')
      : t('ai.faqValidation')
    return
  }

  const text = await askGemini(prompt.value, mode.value)
  if (text) response.value = text
}
</script>

<template>
  <div>
    <div v-if="showHeader" class="text-center reveal reveal-up">
      <MeshBadge variant="accent" class="mb-4">{{ t('ai.badge') }}</MeshBadge>
      <h2 class="font-display text-[clamp(1.75rem,5vw,2.75rem)] font-bold text-mesh-text-primary">
        {{ t('ai.title') }}
      </h2>
      <p class="mt-4 text-base text-mesh-text-secondary">
        {{ t('ai.subtitle') }}
      </p>
    </div>

    <GlassPanel :class="showHeader ? 'mt-8' : ''" class="reveal reveal-up" padding="lg">
      <div class="mb-4 flex gap-2">
        <button
          type="button"
          class="min-h-[44px] flex-1 rounded-mesh px-4 text-sm font-semibold transition-colors"
          :class="mode === 'tariff' ? 'bg-mesh-accent text-white' : 'bg-mesh-accent/10 text-mesh-accent'"
          @click="mode = 'tariff'"
        >
          {{ t('ai.modeTariff') }}
        </button>
        <button
          type="button"
          class="min-h-[44px] flex-1 rounded-mesh px-4 text-sm font-semibold transition-colors"
          :class="mode === 'faq' ? 'bg-mesh-warm text-white' : 'bg-mesh-warm/10 text-mesh-warm'"
          @click="mode = 'faq'"
        >
          {{ t('ai.modeFaq') }}
        </button>
      </div>

      <textarea
        v-model="prompt"
        :placeholder="mode === 'tariff' ? t('ai.tariffPlaceholder') : t('ai.faqPlaceholder')"
        rows="4"
        class="w-full resize-none rounded-mesh border border-[var(--mesh-border)] bg-mesh-surface p-4 text-base focus:border-mesh-accent focus:outline-none focus:ring-2 focus:ring-mesh-accent/20"
      />

      <p v-if="validationError" class="mt-2 text-sm text-red-500" role="alert">
        {{ validationError }}
      </p>

      <MeshButton
        variant="primary"
        size="md"
        class="mt-4 w-full sm:w-auto"
        :loading="loading"
        @click="submit"
      >
        {{ mode === 'tariff' ? t('ai.tariffSubmit') : t('ai.faqSubmit') }}
      </MeshButton>

      <div
        v-if="loading"
        class="mt-4 flex items-center gap-2 text-sm text-mesh-text-secondary"
        aria-live="polite"
      >
        <span class="typing-dot" />
        <span class="typing-dot" />
        <span class="typing-dot" />
        {{ t('ai.thinking') }}
      </div>

      <div
        v-if="renderedResponse"
        class="ai-response mt-6 ai-stream-in"
        v-html="renderedResponse"
      />
    </GlassPanel>
  </div>
</template>

<style scoped>
.typing-dot {
  @apply inline-block h-2 w-2 rounded-full bg-mesh-accent;
  animation: typing-bounce 1.2s var(--ease-reveal-in) infinite;
}
.typing-dot:nth-child(2) { animation-delay: 0.15s; }
.typing-dot:nth-child(3) { animation-delay: 0.3s; }

@keyframes typing-bounce {
  0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
  40% { transform: scale(1); opacity: 1; }
}

.ai-stream-in {
  animation: stream-in 0.5s var(--ease-reveal-in) both;
}

@keyframes stream-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>