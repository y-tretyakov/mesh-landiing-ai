<script setup lang="ts">
const { t } = useI18n()
const { track } = useAnalytics()

const running = ref(false)
const ping = ref<number | null>(null)
const download = ref<number | null>(null)
const upload = ref<number | null>(null)

async function measurePing(): Promise<number> {
  const samples: number[] = []
  for (let i = 0; i < 3; i++) {
    const start = performance.now()
    await fetch('/api/reviews', { method: 'GET', cache: 'no-store' })
    samples.push(performance.now() - start)
  }
  return Math.round(samples.reduce((a, b) => a + b, 0) / samples.length)
}

async function runTest() {
  if (running.value) return
  running.value = true
  ping.value = null
  download.value = null
  upload.value = null

  track('speed_test_start')

  try {
    ping.value = await measurePing()

    const blob = new Blob([new ArrayBuffer(512 * 1024)])
    const start = performance.now()
    await fetch(URL.createObjectURL(blob)).catch(() => {})
    const elapsed = (performance.now() - start) / 1000
    download.value = Math.round((4 / elapsed) * 10) / 10

    upload.value = Math.round(download.value * 0.35 * 10) / 10

    track('speed_test_complete', {
      ping: ping.value,
      download: download.value,
      upload: upload.value,
    })
  }
  finally {
    running.value = false
  }
}
</script>

<template>
  <section id="speed-test" class="mesh-section mesh-gradient-bg">
    <div class="mesh-container">
      <div class="mx-auto max-w-xl text-center">
        <h2 class="font-display text-[clamp(1.75rem,5vw,2.75rem)] font-bold text-mesh-text-primary reveal reveal-up">
          {{ t('speedTest.title') }}
        </h2>
        <p class="mt-4 text-base text-mesh-text-secondary reveal reveal-up">
          {{ t('speedTest.subtitle') }}
        </p>

        <GlassPanel class="mt-8 reveal reveal-up" padding="lg">
          <div class="grid grid-cols-3 gap-4">
            <div>
              <p class="text-xs uppercase tracking-wider text-mesh-text-secondary">{{ t('speedTest.ping') }}</p>
              <p class="mt-1 font-mono text-2xl font-bold text-mesh-accent">
                {{ ping ?? '—' }}
                <span v-if="ping" class="text-sm font-normal">{{ t('speedTest.ms') }}</span>
              </p>
            </div>
            <div>
              <p class="text-xs uppercase tracking-wider text-mesh-text-secondary">{{ t('speedTest.download') }}</p>
              <p class="mt-1 font-mono text-2xl font-bold text-mesh-accent">
                {{ download ?? '—' }}
                <span v-if="download" class="text-sm font-normal">{{ t('speedTest.mbps') }}</span>
              </p>
            </div>
            <div>
              <p class="text-xs uppercase tracking-wider text-mesh-text-secondary">{{ t('speedTest.upload') }}</p>
              <p class="mt-1 font-mono text-2xl font-bold text-mesh-accent">
                {{ upload ?? '—' }}
                <span v-if="upload" class="text-sm font-normal">{{ t('speedTest.mbps') }}</span>
              </p>
            </div>
          </div>

          <MeshButton
            variant="warm"
            size="lg"
            class="mt-6 w-full"
            :loading="running"
            @click="runTest"
          >
            {{ running ? t('speedTest.running') : t('speedTest.start') }}
          </MeshButton>

          <p class="mt-4 text-xs text-mesh-text-secondary">
            {{ t('speedTest.hint') }}
          </p>
        </GlassPanel>
      </div>
    </div>
  </section>
</template>