# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

**Package manager: pnpm** (not npm, even though package.json uses npm syntax).

```bash
pnpm dev                    # dev server (no Cloudflare bindings — D1 unavailable)
pnpm run dev:full           # build + wrangler pages dev (full CF env, D1 works locally)
pnpm build                  # production build → dist/
pnpm preview                # preview the built output
pnpm run deploy             # build + wrangler pages deploy dist (production)
pnpm typecheck              # nuxt typecheck + vue-tsc --noEmit
pnpm lint                   # ESLint (.ts, .vue)
pnpm run db:migrate:local   # apply D1 migrations locally (Wrangler Miniflare)
pnpm run db:migrate:remote  # apply D1 migrations to production
```

### Local setup (first time)

```bash
cp .dev.vars.example .dev.vars   # Wrangler secrets (GEMINI_API_KEY, ADMIN_SECRET)
cp .env.example .env             # Nuxt runtime config
pnpm install
pnpm run db:migrate:local
pnpm run dev:full                # use this if you need D1 or Gemini to work
```

## Architecture

This is a Nuxt 4 marketing/landing site for MESH ISP (Chuhuiv, Ukraine), deployed to Cloudflare Pages. The Nitro server compiles to a `_worker.js` that runs on Cloudflare Workers.

```
Cloudflare Edge
├── Pages (CDN)        → dist/ (prerendered HTML + assets)
├── _worker.js         → Nitro API routes (server/api/, server/routes/)
└── D1 (mesh-leads)    → leads, reviews, analytics_events tables
                           ↓
                    Google Gemini 2.0 Flash API
```

**Rendering modes:**
- `/` and `/agreement` — prerendered at build time (static HTML)
- `/admin/**` — SSR, `index: false` (noindex)
- `server/api/*` — serverless functions running on CF Workers

**Nuxt 4 specifics:** `srcDir` is `app/` (not the root). All app code lives under `app/`. The `nuxt.config.ts` is at the root.

### Component registration

All component subdirs are registered **without path prefix** (configured in `nuxt.config.ts`). Import as `<HeroSection>`, not `<SectionsHeroSection>`. Dirs: `ui`, `layout`, `sections`, `effects`, `seo`.

### i18n pattern

- Locale files: `i18n/locales/{uk,ru,en}.json`. Default: `uk`. Strategy: `no_prefix`.
- `detectBrowserLanguage: false` — language only changes via manual toggle.
- Static data (tariffs, FAQ, audiences) lives in `app/utils/` as the TypeScript source of truth.
- `app/composables/useLocalizedContent.ts` wraps that static data with `te()`/`t()` overrides — translations in the locale JSON files take priority over the TS defaults.

### Theme

Dark by default. Stored in `localStorage` key `theme`. A blocking inline script in `nuxt.config.ts` reads this before hydration to avoid flash. Tailwind uses `darkMode: 'class'` on `<html>`. CSS custom properties are prefixed `--mesh-*`.

### D1 database

Accessed only via the `DB` Cloudflare binding — **not available in `pnpm dev`** (plain Nuxt dev server). Use `pnpm run dev:full` to get the full CF environment. The binding is read via `event.context.cloudflare.env.DB` in server utilities (`server/utils/db.ts`).

Tables: `leads`, `reviews`, `analytics_events`. Migrations in `migrations/`.

### Gemini rate limiting

In-memory only (not persisted across Worker instances). Limit: 20 requests/hour/IP. This is a known limitation — improving it requires Cloudflare KV.

### Environment variables

Server-side secrets (Wrangler): `.dev.vars` locally, Cloudflare Pages → Settings → Environment Variables in production.
- `GEMINI_API_KEY` — Google AI Studio key
- `ADMIN_SECRET` — password for `/admin` (Bearer token)

Public Nuxt runtime config: `.env` locally, `wrangler.toml` `[vars]` / Pages env vars in production.
- `NUXT_PUBLIC_SITE_URL`, `NUXT_PUBLIC_SOCIAL_*`

### Analytics

Client-side events are posted to `POST /api/analytics` and stored in D1 `analytics_events`. The plugin at `app/plugins/analytics.client.ts` initializes tracking. Viewed via `/admin`.

### A/B test (Hero CTA)

`useHeroAbTest` composable assigns variants stored in `localStorage`, fires analytics events on interaction.
