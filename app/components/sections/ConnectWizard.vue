<script setup lang="ts">
const { t } = useI18n()
const { track } = useAnalytics()
const plans = useLocalizedTariffs()

const step = ref(1)
const { address, tariffId, isAvailable } = useConnectState()
const localAddress = ref(address.value)
const localPhone = ref('')
const localName = ref('')
const localNotes = ref('')
const submitting = ref(false)
const success = ref(false)
const error = ref('')

watch(address, (val) => { localAddress.value = val })

const selectedPlan = computed(() => plans.value.find(p => p.id === tariffId.value))

async function submit() {
  error.value = ''
  if (!localAddress.value.trim()) {
    error.value = t('connect.errorAddress')
    step.value = 1
    return
  }
  if (!localPhone.value.trim()) {
    error.value = t('connect.errorPhone')
    step.value = 3
    return
  }

  submitting.value = true
  try {
    await $fetch('/api/leads', {
      method: 'POST',
      body: {
        address: localAddress.value,
        phone: localPhone.value,
        name: localName.value,
        tariff_id: tariffId.value,
        notes: localNotes.value,
        source: 'connect-wizard',
      },
    })
    success.value = true
    track('connect_submit', { tariff: tariffId.value })
  }
  catch {
    error.value = t('connect.errorSubmit')
  }
  finally {
    submitting.value = false
  }
}
</script>

<template>
  <section id="connect" class="mesh-section">
    <div class="mesh-container">
      <div class="mx-auto max-w-xl">
        <h2 class="text-center font-display text-[clamp(1.75rem,5vw,2.75rem)] font-bold text-mesh-text-primary reveal reveal-up">
          {{ t('connect.title') }}
        </h2>
        <p class="mt-4 text-center text-base text-mesh-text-secondary reveal reveal-up">
          {{ t('connect.subtitle') }}
        </p>

        <GlassPanel v-if="success" class="mt-8 text-center reveal reveal-up" padding="lg">
          <div class="text-4xl">✓</div>
          <h3 class="mt-4 font-display text-xl font-bold text-mesh-success">
            {{ t('connect.successTitle') }}
          </h3>
          <p class="mt-2 text-sm text-mesh-text-secondary">
            {{ t('connect.successText') }}
          </p>
        </GlassPanel>

        <GlassPanel v-else class="mt-8 reveal reveal-up" padding="lg">
          <div class="mb-6 flex items-center justify-center gap-2">
            <span
              v-for="n in 3"
              :key="n"
              class="flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold transition-colors"
              :class="step >= n ? 'bg-mesh-accent text-white' : 'bg-mesh-accent/10 text-mesh-text-secondary'"
            >
              {{ n }}
            </span>
          </div>

          <div v-show="step === 1" class="space-y-4">
            <MeshInput
              id="connect-address"
              v-model="localAddress"
              :label="t('connect.address')"
              :placeholder="t('connect.addressPlaceholder')"
            />
            <p
              v-if="isAvailable !== null"
              class="text-sm"
              :class="isAvailable ? 'text-mesh-success' : 'text-mesh-text-secondary'"
            >
              {{ isAvailable ? t('connect.available') : t('connect.unavailable') }}
            </p>
            <MeshButton variant="primary" size="lg" class="w-full" @click="step = 2">
              {{ t('connect.next') }}
            </MeshButton>
          </div>

          <div v-show="step === 2" class="space-y-4">
            <p class="text-sm font-medium text-mesh-text-primary">{{ t('connect.selectTariff') }}</p>
            <div class="space-y-2">
              <label
                v-for="plan in plans"
                :key="plan.id"
                class="flex min-h-[52px] cursor-pointer items-center justify-between rounded-mesh border px-4 py-3 transition-colors"
                :class="tariffId === plan.id ? 'border-mesh-accent bg-mesh-accent/5' : 'border-[var(--mesh-border)]'"
              >
                <span class="flex items-center gap-3">
                  <input v-model="tariffId" type="radio" :value="plan.id" class="accent-mesh-accent">
                  <span class="font-semibold">{{ plan.name }}</span>
                </span>
                <span class="font-mono text-sm text-mesh-text-secondary">{{ plan.price }} {{ t('common.uah') }}</span>
              </label>
            </div>
            <div class="flex gap-3">
              <MeshButton variant="ghost" size="md" class="flex-1" @click="step = 1">
                {{ t('connect.back') }}
              </MeshButton>
              <MeshButton variant="primary" size="md" class="flex-1" @click="step = 3">
                {{ t('connect.next') }}
              </MeshButton>
            </div>
          </div>

          <div v-show="step === 3" class="space-y-4">
            <MeshInput
              id="connect-name"
              v-model="localName"
              :label="t('connect.name')"
              :placeholder="t('connect.namePlaceholder')"
            />
            <MeshInput
              id="connect-phone"
              v-model="localPhone"
              :label="t('connect.phone')"
              type="tel"
              :placeholder="t('connect.phonePlaceholder')"
            />
            <div>
              <label for="connect-notes" class="mb-2 block text-sm font-medium">{{ t('connect.notes') }}</label>
              <textarea
                id="connect-notes"
                v-model="localNotes"
                rows="3"
                class="w-full rounded-mesh border border-[var(--mesh-border)] bg-mesh-surface p-4 text-base focus:border-mesh-accent focus:outline-none"
                :placeholder="t('connect.notesPlaceholder')"
              />
            </div>

            <p v-if="error" class="text-sm text-red-500" role="alert">{{ error }}</p>

            <div class="flex gap-3">
              <MeshButton variant="ghost" size="md" class="flex-1" @click="step = 2">
                {{ t('connect.back') }}
              </MeshButton>
              <MeshButton
                variant="warm"
                size="lg"
                class="flex-1"
                :loading="submitting"
                @click="submit"
              >
                {{ t('connect.submit') }}
              </MeshButton>
            </div>

            <p v-if="selectedPlan" class="text-center text-xs text-mesh-text-secondary">
              {{ t('connect.tariffSummary', { name: selectedPlan.name, price: selectedPlan.price }) }}
            </p>
          </div>
        </GlassPanel>
      </div>
    </div>
  </section>
</template>