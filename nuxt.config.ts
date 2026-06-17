export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  future: {
    compatibilityVersion: 4,
  },
  devtools: { enabled: true },
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxt/image',
    '@vueuse/nuxt',
    '@nuxtjs/i18n',
  ],
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'uk', class: 'dark' },
      title: 'MESH — Високошвидкісний Інтернет з AI-помічником',
      meta: [
        { name: 'description', content: 'Стабільне оптоволоконне з\'єднання до 1 Гбіт/с у м. Чугуїв. Тарифи, AI-консультант, підключення онлайн.' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'theme-color', content: '#06080F', media: '(prefers-color-scheme: dark)' },
        { name: 'theme-color', content: '#F4F6FA', media: '(prefers-color-scheme: light)' },
        { name: 'color-scheme', content: 'light dark' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'MESH' },
        { property: 'og:title', content: 'MESH — Високошвидкісний Інтернет' },
        { property: 'og:description', content: 'Оптоволокно GPON до 1 Гбіт/с у Чугуєві та районі. AI-помічник, швидке підключення.' },
        { property: 'og:image', content: 'https://mesh.org.ua/images/logo.png' },
        { property: 'og:locale', content: 'uk_UA' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:image', content: 'https://mesh.org.ua/images/logo.png' },
      ],
      script: [
        {
          children: `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':true;document.documentElement.classList.toggle('dark',d)}catch(e){document.documentElement.classList.add('dark')}})();`,
          type: 'text/javascript',
          tagPosition: 'head',
        },
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/images/logo.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Syne:wght@600;700;800&display=swap',
        },
      ],
    },
  },
  i18n: {
    locales: [
      { code: 'uk', language: 'uk-UA', file: 'uk.json', name: 'Українська' },
      { code: 'ru', language: 'ru-RU', file: 'ru.json', name: 'Русский' },
      { code: 'en', language: 'en-US', file: 'en.json', name: 'English' },
    ],
    defaultLocale: 'uk',
    lazy: true,
    langDir: 'locales',
    strategy: 'no_prefix',
    detectBrowserLanguage: false,
  },
  image: {
    quality: 80,
    format: ['webp', 'avif'],
    screens: {
      xs: 320,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
    },
    cloudflare: {
      baseURL: process.env.NUXT_PUBLIC_CF_IMAGES_HASH
        ? `https://imagedelivery.net/${process.env.NUXT_PUBLIC_CF_IMAGES_HASH}`
        : undefined,
    },
  },
  nitro: {
    preset: 'cloudflare_pages',
    prerender: {
      autoSubfolderIndex: false,
      routes: ['/', '/agreement'],
    },
  },
  routeRules: {
    '/admin/**': { ssr: true, index: false },
    '/**': {
      headers: {
        'X-Frame-Options': 'DENY',
        'X-Content-Type-Options': 'nosniff',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
        'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
      },
    },
  },
  runtimeConfig: {
    geminiApiKey: process.env.GEMINI_API_KEY || '',
    adminSecret: process.env.ADMIN_SECRET || '',
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://mesh.org.ua',
      cloudflareImagesAccountHash: process.env.NUXT_PUBLIC_CF_IMAGES_HASH || '',
      socialTelegram: process.env.NUXT_PUBLIC_SOCIAL_TELEGRAM || '',
      socialFacebook: process.env.NUXT_PUBLIC_SOCIAL_FACEBOOK || '',
      socialYoutube: process.env.NUXT_PUBLIC_SOCIAL_YOUTUBE || '',
    },
  },
  tailwindcss: {
    cssPath: '~/assets/css/main.css',
  },
  components: {
    dirs: [
      { path: '~/components/ui', pathPrefix: false },
      { path: '~/components/layout', pathPrefix: false },
      { path: '~/components/sections', pathPrefix: false },
      { path: '~/components/effects', pathPrefix: false },
      { path: '~/components/seo', pathPrefix: false },
    ],
  },
  vite: {
    optimizeDeps: {
      include: ['marked'],
    },
  },
})