<script setup lang="ts">
const { t } = useI18n()
const socialLinks = useSocialLinks()
const year = new Date().getFullYear()

const phones = [
  { label: '+38 (096) 686-04-28', href: 'tel:+380966860428' },
  { label: '+38 (095) 934-77-78', href: 'tel:+380959347778' },
  { label: '+38 (063) 123-63-33', href: 'tel:+380631236333' },
]
</script>

<template>
  <footer id="contact" class="border-t border-[var(--mesh-border)] bg-mesh-surface">
    <div class="mesh-container mesh-section !py-12 sm:!py-16">
      <div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div class="sm:col-span-2 lg:col-span-1">
          <div class="flex items-center gap-3">
            <MeshLogo size="md" />
            <div>
              <div class="font-display text-xl font-bold">{{ t('brand.name') }}</div>
              <div class="text-sm text-mesh-text-secondary">{{ t('brand.tagline') }}</div>
            </div>
          </div>
          <p class="mt-4 text-sm leading-relaxed text-mesh-text-secondary">
            {{ t('footer.tagline') }}
          </p>
          <div class="mt-4 flex gap-3">
            <a
              v-for="link in socialLinks"
              :key="link.id"
              :href="link.href"
              target="_blank"
              rel="noopener noreferrer"
              class="text-mesh-text-secondary hover:text-mesh-accent"
              :aria-label="link.label"
            >
              {{ link.id === 'telegram' ? 'TG' : link.id === 'facebook' ? 'FB' : 'YT' }}
            </a>
          </div>
        </div>

        <div>
          <h3 class="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-mesh-text-primary">
            {{ t('footer.contacts') }}
          </h3>
          <address class="space-y-2 text-sm not-italic text-mesh-text-secondary">
            <p>{{ t('footer.location') }}</p>
            <p v-for="phone in phones" :key="phone.href">
              <a :href="phone.href" class="hover:text-mesh-accent">{{ phone.label }}</a>
            </p>
            <p>
              <a href="mailto:tov.bpplus@gmail.com" class="hover:text-mesh-accent">tov.bpplus@gmail.com</a>
            </p>
          </address>
        </div>

        <div>
          <h3 class="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-mesh-text-primary">
            {{ t('footer.navigation') }}
          </h3>
          <ul class="space-y-2 text-sm text-mesh-text-secondary">
            <li><a href="#tariffs" class="hover:text-mesh-accent">{{ t('nav.tariffs') }}</a></li>
            <li><a href="#faq" class="hover:text-mesh-accent">{{ t('nav.faq') }}</a></li>
            <li><NuxtLink to="/agreement" class="hover:text-mesh-accent">{{ t('footer.agreement') }}</NuxtLink></li>
            <li>
              <a href="https://billing.mesh.org.ua:9443/" target="_blank" rel="noopener" class="hover:text-mesh-accent">
                {{ t('nav.cabinet') }}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 class="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-mesh-text-primary">
            {{ t('footer.connectTitle') }}
          </h3>
          <MeshButton variant="primary" href="#connect" class="w-full sm:w-auto">
            {{ t('footer.connectCta') }}
          </MeshButton>
        </div>
      </div>

      <div class="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[var(--mesh-border)] pt-8 text-center text-xs text-mesh-text-secondary sm:flex-row sm:text-left">
        <p>{{ t('footer.copyright', { year }) }}</p>
        <p>{{ t('footer.company') }}</p>
        <p>{{ t('footer.credits') }}</p>
      </div>
    </div>
  </footer>
</template>