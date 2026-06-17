/// <reference types="@cloudflare/workers-types" />

declare module 'h3' {
  interface H3EventContext {
    cloudflare?: {
      env: {
        DB: D1Database
        GEMINI_API_KEY?: string
        NUXT_PUBLIC_SITE_URL?: string
        ADMIN_SECRET?: string
      }
      context: ExecutionContext
    }
  }
}

export {}