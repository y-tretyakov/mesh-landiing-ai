<script setup lang="ts">
const { t } = useI18n()
const plans = useLocalizedTariffs()
const features = useLocalizedCompareFeatures()
</script>

<template>
  <section id="tariff-compare" class="mesh-section">
    <div class="mesh-container">
      <h2 class="mb-8 text-center font-display text-[clamp(1.5rem,4vw,2.25rem)] font-bold text-mesh-text-primary reveal reveal-up sm:mb-12">
        {{ t('compare.title') }}
      </h2>

      <div class="overflow-x-auto reveal reveal-up">
        <table class="w-full min-w-[540px] border-collapse text-sm sm:text-base">
          <thead>
            <tr>
              <th class="p-3 text-left text-mesh-text-secondary" />
              <th
                v-for="plan in plans"
                :key="plan.id"
                class="p-3 text-center font-display font-bold"
                :class="{
                  'text-mesh-econom': plan.accent === 'econom',
                  'text-mesh-standart': plan.accent === 'standart',
                  'text-mesh-premium': plan.accent === 'premium',
                }"
              >
                {{ plan.name }}
                <div class="mt-1 text-xs font-normal text-mesh-text-secondary">{{ plan.price }} {{ t('common.uah') }}</div>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="row in features"
              :key="row.label"
              class="border-t border-[var(--mesh-border)]"
            >
              <td class="p-3 font-medium text-mesh-text-primary">{{ row.label }}</td>
              <td
                v-for="(val, i) in row.values"
                :key="i"
                class="p-3 text-center text-mesh-text-secondary"
              >
                {{ val }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>