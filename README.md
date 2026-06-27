# MESH v4.0

Лендинг интернет-провайдера **MESH** ([mesh.org.ua](https://mesh.org.ua)) — г. Чугуев, Харьковская область. Современный маркетинговый сайт с AI-ассистентом, формой подключения, аналитикой и админ-панелью.

**Владелец:** ООО «БЮРО УСЛУГ ПЛЮС»

---

## Технологии

| Уровень | Стек |
|---------|------|
| Frontend | [Nuxt 4](https://nuxt.com), Vue 3, TypeScript |
| Стили | Tailwind CSS, `@tailwindcss/typography` |
| i18n | `@nuxtjs/i18n` — украинский (по умолчанию), русский, английский |
| Изображения | `@nuxt/image` (WebP/AVIF, ipx — free tier) |
| Хостинг | Cloudflare Pages (Nitro preset `cloudflare_pages`) |
| База данных | Cloudflare D1 (SQLite) — заявки, отзывы, аналитика |
| AI | Google Gemini API — консультант по тарифам и FAQ |
| CI/CD | GitHub Actions → Cloudflare Pages |

---

## Требования

- **Node.js** 20 LTS или новее (рекомендуется 22 — как в CI)
- **npm** 10+
- **Wrangler** 4.x (устанавливается как devDependency)
- Учётная запись **Cloudflare** (для деплоя и D1)
- Ключ **Google Gemini API** (для AI-ассистента)

---

## Быстрый старт (локально)

### 1. Клонирование и зависимости

```bash
git clone <repository-url> MESH-v4.0
cd MESH-v4.0
npm install
```

### 2. Переменные окружения

```bash
cp .dev.vars.example .dev.vars
```

Отредактируйте `.dev.vars` — минимум `GEMINI_API_KEY`. Файл в `.gitignore`, в репозиторий не попадёт.

### 3. База данных D1 (локально)

```bash
npm run db:migrate:local
```

Создаёт таблицы `leads`, `reviews`, `analytics_events` и заполняет демо-отзывы.

### 4. Режимы разработки

#### A. UI-разработка (быстрый HMR)

```bash
npm run dev
```

Откройте [http://127.0.0.1:3000](http://127.0.0.1:3000)

Подходит для вёрстки и компонентов. API-маршруты с D1 могут быть недоступны без привязки Cloudflare.

#### B. Полный стек (API + D1)

```bash
npm run build
npx wrangler pages dev dist
```

Эмуляция Cloudflare Pages с локальной D1. Требуется `.dev.vars` с ключами.

### 5. Проверка продакшн-сборки

```bash
npm run build
npm run preview
```

---

## Скрипты npm

| Команда | Описание |
|---------|---------|
| `npm run dev` | Dev-сервер Nuxt |
| `npm run build` | Продакшн-сборка → `dist/` |
| `npm run preview` | Предпросмотр сборки |
| `npm run deploy` | Сборка + деплой на Cloudflare Pages |
| `npm run db:migrate:local` | Миграции D1 (локально) |
| `npm run db:migrate:remote` | Миграции D1 (продакшн) |

---

## Переменные окружения

| Переменная | Тип | Описание |
|------------|-----|---------|
| `GEMINI_API_KEY` | Secret | Ключ Google Gemini для `/api/gemini` |
| `ADMIN_SECRET` | Secret | Пароль для `/admin` |
| `NUXT_PUBLIC_SITE_URL` | Public | Канонический URL сайта (по умолчанию `https://mesh.org.ua`) |
| `NUXT_PUBLIC_SOCIAL_TELEGRAM` | Public | Ссылка Telegram |
| `NUXT_PUBLIC_SOCIAL_FACEBOOK` | Public | Ссылка Facebook |
| `NUXT_PUBLIC_SOCIAL_YOUTUBE` | Public | Ссылка YouTube |

В Cloudflare Pages секреты задаются в Dashboard → Settings → Environment variables.

---

## Деплой

### Через CLI

```bash
npm run deploy
```

Требуется авторизация Wrangler (`npx wrangler login`).

### Через GitHub Actions (PROD)

Workflow: `.github/workflows/deploy.yml`

При пуше в `main` автоматически:
1. `npm ci` + `npm run build`
2. `wrangler pages deploy dist --project-name=mesh-landing` (production)

### Через GitHub Actions (DEV)

При пуше в `dev` — автоматический preview-деплой в тот же Pages-проект (с D1 базой `mesh-leads-dev`).

**Секреты репозитория (общие):**

| Секрет | Описание |
|--------|---------|
| `CLOUDFLARE_API_TOKEN` | API-токен с правами Pages |
| `CLOUDFLARE_ACCOUNT_ID` | ID аккаунта Cloudflare |
| `GEMINI_API_KEY` | Ключ Gemini (build-time) |

### Первый деплой Cloudflare

1. Создайте проект Pages `mesh-landing`
2. Создайте D1 базы: `mesh-leads` (PROD) и `mesh-leads-dev` (DEV/preview)
3. Привяжите D1 binding `DB`:
   - Production → `mesh-leads`
   - Preview → `mesh-leads-dev`
4. Добавьте секреты в Pages (GEMINI_API_KEY, ADMIN_SECRET)
5. Запустите `npm run db:migrate:remote` для PROD и `wrangler d1 migrations apply mesh-leads-dev --remote` для DEV

---

## Структура проекта

```
MESH-v4.0/
├── app/                    # Nuxt 4 application (srcDir)
│   ├── assets/css/         # Tailwind + design tokens
│   ├── components/
│   │   ├── layout/         # Header, Footer, ScrollToTop, …
│   │   ├── sections/       # Hero, Tariffs, FAQ, AI, …
│   │   ├── ui/             # MeshButton, MeshLogo, …
│   │   ├── effects/        # Plexus, MeshCanvas
│   │   └── seo/            # JSON-LD
│   ├── composables/        # useTheme, useAnalytics, …
│   ├── content/            # agreement.uk.html (публичный договор)
│   ├── pages/              # /, /agreement, /admin
│   ├── plugins/            # analytics.client.ts
│   └── utils/              # tariffs, coverage, address, …
├── i18n/locales/           # uk.json, ru.json, en.json
├── server/
│   ├── api/                # REST endpoints (Nitro)
│   └── routes/             # sitemap.xml
├── migrations/             # D1 SQL миграции
├── public/images/          # Статичные изображения
├── nuxt.config.ts
├── wrangler.toml
└── docs/PROJECT.md         # Детальная документация
```

---

## Основные возможности

- **Адаптивный дизайн** — mobile-first, sticky CTA, мобильное меню
- **Тема** — тёмная по умолчанию, переключатель light/dark
- **Язык** — украинский по умолчанию, переключатель UA/RU/EN
- **Публичный договор** — `/agreement`, полный текст на украинском
- **Тарифы** — Econom / Standart / Premium, калькулятор и сравнение
- **Проверка адреса** — зоны покрытия Чугуева и района
- **AI-ассистент** — Gemini: подбор тарифа и ответы на FAQ
- **Форма подключения** — 3-шаговый wizard, сохранение в D1
- **Отзывы** — карусель с D1
- **Speed test** — виджет теста скорости
- **Аналитика** — воронка событий в D1
- **Админ** — `/admin` (заявки, события, воронка)
- **SEO** — JSON-LD, sitemap, Open Graph, security headers

---

## API (кратко)

| Метод | Путь | Описание |
|-------|------|---------|
| `POST` | `/api/leads` | Заявка на подключение |
| `GET` | `/api/reviews` | Опубликованные отзывы |
| `POST` | `/api/gemini` | AI-консультант |
| `POST` | `/api/analytics` | События аналитики |
| `GET` | `/api/admin/dashboard` | Данные админ-панели (auth) |
| `GET` | `/sitemap.xml` | Карта сайта |

Подробнее — в [docs/PROJECT.md](docs/PROJECT.md).

---

## Лицензия

Приватный проект. © ООО «БЮРО УСЛУГ ПЛЮС».

Сайт разработан [@CodeWarlord](https://github.com/CodeWarlord).