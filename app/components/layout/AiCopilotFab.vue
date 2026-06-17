<script setup lang="ts">
const open = ref(false)
const isMobile = useMediaQuery('(max-width: 1023px)')

function close() {
  open.value = false
}
</script>

<template>
  <div v-if="isMobile">
    <button
      type="button"
      class="fixed bottom-[calc(var(--sticky-cta-height)+1rem+env(safe-area-inset-bottom,0px))] right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-mesh-accent text-2xl text-white shadow-mesh-glow transition-transform active:scale-95"
      aria-label="Відкрити AI-помічник"
      @click="open = true"
    >
      ✨
    </button>

    <Teleport to="body">
      <Transition name="ai-sheet">
        <div
          v-if="open"
          class="fixed inset-0 z-50 flex flex-col bg-mesh-void"
          role="dialog"
          aria-modal="true"
          aria-label="AI-помічник"
        >
          <div class="flex h-14 items-center justify-between border-b border-[var(--mesh-border)] px-4">
            <span class="font-display font-bold">AI-помічник MESH</span>
            <button
              type="button"
              class="flex h-12 w-12 items-center justify-center rounded-mesh"
              aria-label="Закрити"
              @click="close"
            >
              <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div class="flex-1 overflow-y-auto p-4">
            <AiCopilotPanel :show-header="false" />
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.ai-sheet-enter-active {
  transition: transform 0.42s var(--ease-reveal-in), opacity 0.36s var(--ease-reveal-in);
}
.ai-sheet-leave-active {
  transition: transform 0.34s var(--ease-reveal-out), opacity 0.28s var(--ease-reveal-out);
}
.ai-sheet-enter-from,
.ai-sheet-leave-to {
  transform: translateY(100%);
  opacity: 0;
}
</style>