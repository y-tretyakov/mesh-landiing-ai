# MESH v4.0

Лендінг інтернет-провайдера **MESH** ([mesh.org.ua](https://mesh.org.ua)) — м. Чугуїв, Харківська область. Сучасний маркетинговий сайт з AI-помічником, формою підключення, аналітикою та адмін-панеллю.

**Власник:** ТОВ «БЮРО ПОСЛУГ ПЛЮС»

---

## Технології

| Шар | Стек |
|-----|------|
| Frontend | [Nuxt 4](https://nuxt.com), Vue 3, TypeScript |
| Стилі | Tailwind CSS, `@tailwindcss/typography` |
| i18n | `@nuxtjs/i18n` — українська (за замовч.), російська, англійська |
| Зображення | `@nuxt/image` (WebP/AVIF, опційно Cloudflare Images) |
| Хостинг | Cloudflare Pages (Nitro preset `cloudflare_pages`) |
| База даних | Cloudflare D1 (SQLite) — заявки, відгуки, аналітика |
| AI | Google Gemini API — консультант з тарифів і FAQ |
| CI/CD | GitHub Actions → Cloudflare Pages |

---

## Вимоги

- **Node.js** 20 LTS або новіший (рекомендовано 22 — як у CI)
- **npm** 10+
- **Wrangler** 4.x (встановлюється як devDependency)
- Обліковий запис **Cloudflare** (для деплою та D1)
- Ключ **Google Gemini API** (для AI-помічника)

---

## Швидкий старт (локально)

### 1. Клонування та залежності

```bash
git clone <repository-url> MESH-v4.0
cd MESH-v4.0
npm install
```

### 2. Змінні середовища

```bash
cp .dev.vars.example .dev.vars
```

Відредагуйте `.dev.vars` — мінімум `GEMINI_API_KEY`. Файл у `.gitignore`, у репозиторій не потрапляє.

### 3. База даних D1 (локально)

```bash
npm run db:migrate:local
```

Створює таблиці `leads`, `reviews`, `analytics_events` і наповнює демо-відгуки.

### 4. Режими розробки

#### A. UI-розробка (швидкий HMR)

```bash
npm run dev
```

Відкрийте [http://127.0.0.1:3000](http://127.0.0.1:3000)

Підходить для вёрстки та компонентів. API-маршрути з D1 можуть бути недоступні без прив'язки Cloudflare.

#### B. Повний стек (API + D1)

```bash
npm run build
npx wrangler pages dev dist
```

Емуляція Cloudflare Pages з локальною D1. Потрібен `.dev.vars` з ключами.

### 5. Перевірка продакшн-збірки

```bash
npm run build
npm run preview
```

---

## Скрипти npm

| Команда | Опис |
|---------|------|
| `npm run dev` | Dev-сервер Nuxt |
| `npm run build` | Продакшн-збірка → `dist/` |
| `npm run preview` | Попередній перегляд збірки |
| `npm run deploy` | Збірка + деплой на Cloudflare Pages |
| `npm run db:migrate:local` | Міграції D1 (локально) |
| `npm run db:migrate:remote` | Міграції D1 (продакшн) |

---

## Змінні середовища

| Змінна | Тип | Опис |
|--------|-----|------|
| `GEMINI_API_KEY` | Secret | Ключ Google Gemini для `/api/gemini` |
| `ADMIN_SECRET` | Secret | Пароль для `/admin` |
| `NUXT_PUBLIC_SITE_URL` | Public | Канонічний URL сайту (за замовч. `https://mesh.org.ua`) |
| `NUXT_PUBLIC_CF_IMAGES_HASH` | Public | Hash Cloudflare Images (опційно) |
| `NUXT_PUBLIC_SOCIAL_TELEGRAM` | Public | Посилання Telegram |
| `NUXT_PUBLIC_SOCIAL_FACEBOOK` | Public | Посилання Facebook |
| `NUXT_PUBLIC_SOCIAL_YOUTUBE` | Public | Посилання YouTube |

У Cloudflare Pages secrets задаються в Dashboard → Settings → Environment variables.

---

## Деплой

### Через CLI

```bash
npm run deploy
```

Потрібна авторизація Wrangler (`npx wrangler login`).

### Через GitHub Actions

Workflow: `.github/workflows/deploy.yml`

При пуші в `main` автоматично:
1. `npm ci` + `npm run build`
2. `wrangler pages deploy dist --project-name=mesh-landing`

**Secrets у репозиторії:**

| Secret | Опис |
|--------|------|
| `CLOUDFLARE_API_TOKEN` | API-токен з правами Pages |
| `CLOUDFLARE_ACCOUNT_ID` | ID акаунту Cloudflare |
| `GEMINI_API_KEY` | Ключ Gemini (build-time) |

### Перший деплой Cloudflare

1. Створіть проєкт Pages `mesh-landing`
2. Створіть D1 базу `mesh-leads`, скопіюйте `database_id` у `wrangler.toml`
3. Прив'яжіть D1 binding `DB` до Pages-проєкту
4. Додайте secrets у Pages (GEMINI_API_KEY, ADMIN_SECRET)
5. Запустіть `npm run db:migrate:remote`

---

## Структура проєкту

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
│   ├── content/            # agreement.uk.html (публічний договір)
│   ├── pages/              # /, /agreement, /admin
│   ├── plugins/            # analytics.client.ts
│   └── utils/              # tariffs, coverage, address, …
├── i18n/locales/           # uk.json, ru.json, en.json
├── server/
│   ├── api/                # REST endpoints (Nitro)
│   └── routes/             # sitemap.xml
├── migrations/             # D1 SQL міграції
├── public/images/          # Статичні зображення
├── nuxt.config.ts
├── wrangler.toml
└── docs/PROJECT.md         # Детальна документація
```

---

## Основні можливості

- **Адаптивний дизайн** — mobile-first, sticky CTA, мобільне меню
- **Тема** — тёмна за замовчуванням, перемикач light/dark
- **Мова** — українська за замовчуванням, перемикач UA/RU/EN
- **Публічний договір** — `/agreement`, повний текст українською
- **Тарифи** — Econom / Standart / Premium, калькулятор і порівняння
- **Перевірка адреси** — зони покриття Чугуєва та району
- **AI-помічник** — Gemini: підбір тарифу та відповіді на FAQ
- **Форма підключення** — 3-кроковий wizard, збереження в D1
- **Відгуки** — карусель з D1
- **Speed test** — віджет тесту швидкості
- **Аналітика** — воронка подій у D1
- **Адмін** — `/admin` (заявки, події, воронка)
- **SEO** — JSON-LD, sitemap, Open Graph, security headers

---

## API (коротко)

| Метод | Шлях | Опис |
|-------|------|------|
| `POST` | `/api/leads` | Заявка на підключення |
| `GET` | `/api/reviews` | Опубліковані відгуки |
| `POST` | `/api/gemini` | AI-консультант |
| `POST` | `/api/analytics` | Подія аналітики |
| `GET` | `/api/admin/dashboard` | Дані адмін-панелі (auth) |
| `GET` | `/sitemap.xml` | Карта сайту |

Детальніше — у [docs/PROJECT.md](docs/PROJECT.md).

---

## Ліцензія

Приватний проєкт. © ТОВ «БЮРО ПОСЛУГ ПЛЮС».

Сайт розроблено [@CodeWarlord](https://github.com/CodeWarlord).