<script setup lang="ts">
definePageMeta({ layout: false })

const { t } = useI18n()
const token = useCookie<string | null>('mesh_admin_token')
const password = ref('')
const error = ref('')
const loading = ref(false)

interface DashboardData {
  leads: Array<Record<string, unknown>>
  funnel: Array<{ event: string, count: number }>
  recentEvents: Array<Record<string, unknown>>
}

const dashboard = ref<DashboardData | null>(null)

useSeoMeta({
  title: 'MESH Admin',
  robots: 'noindex, nofollow',
})

async function loadDashboard() {
  if (!token.value) return
  loading.value = true
  try {
    dashboard.value = await $fetch('/api/admin/dashboard', {
      headers: { Authorization: `Bearer ${token.value}` },
    })
  }
  catch {
    token.value = null
    dashboard.value = null
  }
  finally {
    loading.value = false
  }
}

async function login() {
  error.value = ''
  loading.value = true
  try {
    token.value = password.value
    await loadDashboard()
    if (!dashboard.value) {
      error.value = t('admin.invalidPassword')
      token.value = null
    }
  }
  catch {
    error.value = t('admin.invalidPassword')
    token.value = null
  }
  finally {
    loading.value = false
    password.value = ''
  }
}

function logout() {
  token.value = null
  dashboard.value = null
}

onMounted(() => {
  if (token.value) loadDashboard()
})

const funnelLabels: Record<string, string> = {
  hero_ab_impression: 'heroViews',
  hero_ab_click: 'heroClicks',
  connect_submit: 'connectSubmits',
  speed_test_complete: 'speedTest',
}
</script>

<template>
  <div class="min-h-[100dvh] bg-mesh-void px-4 py-12 text-mesh-text-primary">
    <div class="mx-auto max-w-4xl">
      <h1 class="font-display text-3xl font-bold">{{ t('admin.title') }}</h1>

      <GlassPanel v-if="!token" class="mt-8 max-w-md" padding="lg">
        <form class="space-y-4" @submit.prevent="login">
          <label class="block text-sm font-medium">{{ t('admin.password') }}</label>
          <input
            v-model="password"
            type="password"
            class="w-full rounded-mesh border border-[var(--mesh-border)] bg-mesh-surface px-4 py-3"
          >
          <p v-if="error" class="text-sm text-red-500">{{ error }}</p>
          <MeshButton type="submit" variant="primary" size="md" class="w-full" :loading="loading">
            {{ t('admin.login') }}
          </MeshButton>
        </form>
      </GlassPanel>

      <template v-else>
        <div class="mt-6 flex justify-end">
          <MeshButton variant="ghost" size="sm" @click="logout">{{ t('admin.logout') }}</MeshButton>
        </div>

        <div v-if="loading" class="mt-8 text-mesh-text-secondary">...</div>

        <template v-else-if="dashboard">
          <GlassPanel class="mt-8" padding="lg">
            <h2 class="font-display text-xl font-bold">{{ t('admin.funnel') }}</h2>
            <ul class="mt-4 space-y-2 text-sm">
              <li
                v-for="item in dashboard.funnel"
                :key="item.event"
                class="flex justify-between border-b border-[var(--mesh-border)] py-2"
              >
                <span>{{ t(`admin.${funnelLabels[item.event] || 'events'}`) }}</span>
                <span class="font-mono font-bold">{{ item.count }}</span>
              </li>
              <li v-if="!dashboard.funnel.length" class="text-mesh-text-secondary">{{ t('admin.noData') }}</li>
            </ul>
          </GlassPanel>

          <GlassPanel class="mt-6" padding="lg">
            <h2 class="font-display text-xl font-bold">{{ t('admin.leads') }}</h2>
            <div class="mt-4 overflow-x-auto">
              <table class="w-full min-w-[600px] text-left text-sm">
                <thead>
                  <tr class="border-b border-[var(--mesh-border)] text-mesh-text-secondary">
                    <th class="p-2">ID</th>
                    <th class="p-2">Адреса</th>
                    <th class="p-2">Телефон</th>
                    <th class="p-2">Тариф</th>
                    <th class="p-2">Джерело</th>
                    <th class="p-2">Дата</th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    v-for="lead in dashboard.leads"
                    :key="String(lead.id)"
                    class="border-b border-[var(--mesh-border)]"
                  >
                    <td class="p-2 font-mono">{{ lead.id }}</td>
                    <td class="p-2">{{ lead.address }}</td>
                    <td class="p-2">{{ lead.phone || '—' }}</td>
                    <td class="p-2">{{ lead.tariff_id || '—' }}</td>
                    <td class="p-2">{{ lead.source }}</td>
                    <td class="p-2 text-xs text-mesh-text-secondary">{{ lead.created_at }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </GlassPanel>
        </template>
      </template>
    </div>
  </div>
</template>