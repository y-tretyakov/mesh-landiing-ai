# MESH Landing — Руководство для разработчика

## Общая информация
- **Название проекта**: MESH Landing
- **Цель**: Лендинг + мини-CRM (заявки, отзывы, AI-ассистент, админка)
- **Основной стек**: Nuxt 4 + Cloudflare (Pages + D1) + Gemini
- **Package manager**: **pnpm** (используется везде)
- **Ограничение**: Только **бесплатные тарифы Cloudflare** (Pages, D1, Workers)

## Стек технологий
- **Nuxt 4** (`compatibilityVersion: 4`, `future` flags, `srcDir: 'app/'`)
- **Vue 3 + TypeScript**
- **Tailwind CSS** (тёмная тема через `class` + CSS-переменные `mesh-*`)
- **Cloudflare Pages** + **Nitro** (`preset: cloudflare_pages`)
- **D1** (binding `DB`, бесплатный план)
- **Google Gemini 2.0 Flash** (AI-ассистент)
- **i18n**: `@nuxtjs/i18n` со стратегией `no_prefix` (дефолт — `uk`)

## Работа с AI-агентами (обязательное правило)

**Все значимые изменения** в проекте выполняются **не самостоятельно**, а через агентов.

### Обязательный процесс:
1. **Planning Agent** — всегда первый шаг. Он:
   - Анализирует задачу
   - Составляет детальный план
   - Выявляет риски (особенно лимиты бесплатного тарифа Cloudflare)
   - Разбивает на подзадачи
   - Определяет, каких агентов привлечь
   - **Задаёт уточняющие вопросы** (токены, доступы, предпочтения и т.д.)

2. Параллельное выполнение:
   - **Research Agent** — исследования, лучшие практики
   - **Coding Agent** — реализация кода
   - **Testing Agent** — написание и прогон тестов
   - **Review Agent** — code review, безопасность, производительность
   - **Deployment Agent** — миграции, деплой, пост-проверка

**Пример промпта для Planning Agent**:
> Задача: [твоё описание]. Работай строго в рамках бесплатных тарифов Cloudflare. Составь подробный план с рисками. Задай мне все необходимые вопросы по токенам, ключам и доступам. Разбей на подзадачи и укажи, каких агентов нужно запустить параллельно.

**Planning Agent всегда должен**:
- Просить токены/ключи с объяснением, где их взять.
- Предлагать альтернативы.
- Учитывать долгосрочные последствия.

## Команды (package.json)

```json
{
  "scripts": {
    "dev": "nuxt dev",
    "build": "nuxt build",
    "preview": "nuxt preview",
    "deploy": "pnpm build && wrangler pages deploy dist",
    "db:migrate:local": "wrangler d1 migrations apply DB --local",
    "db:migrate:remote": "wrangler d1 migrations apply DB --remote",
    "db:list": "wrangler d1 list",
    "dev:full": "pnpm build && wrangler pages dev dist --local",
    "typecheck": "nuxt typecheck && vue-tsc --noEmit",
    "lint": "eslint . --ext .ts,.vue",
    "prepare": "nuxt prepare"
  }
}
```

## Локальная разработка

**Planning Agent должен задать вопросы** перед началом:
- Есть ли актуальные `.dev.vars` и `.env`?
- Нужны ли новые API-ключи?

**Шаги**:
1. `cp .dev.vars.example .dev.vars`
2. `cp .env.example .env`

**Где брать ключи**:
- **GEMINI_API_KEY** — зайди в [Google AI Studio](https://aistudio.google.com/app/apikey), создай новый ключ (бесплатный tier с дневными лимитами).
- **ADMIN_SECRET** — сгенерируй сильный секрет: `openssl rand -hex 32` или онлайн-генератор.
- Cloudflare — выполни `wrangler login` один раз.

3. `pnpm install`
4. `pnpm run db:migrate:local`
5. `pnpm run dev` или `pnpm run dev:full`

## Структура проекта
- `app/` — основной код Nuxt 4 (pages, components, composables, plugins)
- `server/` — Nitro сервер (API routes, middleware, utils, sitemap)
- `migrations/` — SQL-миграции D1 (`leads`, `reviews`, `analytics_events`)
- `i18n/locales/` — `uk.json` (default), `ru.json`, `en.json`
- `public/` — статические файлы
- `.dev.vars` / `.env` — секреты

## API Endpoints
- `POST /api/leads` — заявки
- `GET /api/reviews` — отзывы
- `POST /api/gemini` — AI (rate-limit 20/час/IP)
- `POST /api/analytics` — события в D1
- `GET /api/admin/dashboard` — админка

## D1 Миграции
Рекомендуется **Drizzle ORM + drizzle-kit** (бесплатно).

```bash
pnpm dlx drizzle-kit generate
pnpm run db:migrate:local
```

## CI/CD
- GitHub Actions (`pnpm ci`)
- Автоматический деплой на push в `main` / `dev`
- Разные D1 базы для production и preview

## Важные замечания
- D1 binding всегда называется `DB`
- Rate-limiting Gemini сейчас in-memory (можно улучшить через KV)
- Изображения — через `@nuxt/image` (ipx provider)

## Что дальше улучшать (приоритет)
1. ESLint + Prettier + Husky
2. Vitest + тесты
3. Persisted rate-limiting (KV)
4. Более строгие security headers

---
