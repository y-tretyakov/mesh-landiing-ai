# MESH v4.0 — Документація проєкту

## 1. Огляд

**MESH v4.0** — повна перебудова маркетингового сайту інтернет-провайдера MESH. Замінює попередній Angular SPA. Сайт орієнтований на конверсію: перевірка покриття → вибір тарифу → заявка на підключення.

**Продакшн URL:** https://mesh.org.ua  
**Особистий кабінет:** https://billing.mesh.org.ua:9443/  
**Юридична особа:** ТОВ «БЮРО ПОСЛУГ ПЛЮС», ЄДРПОУ 38583779

---

## 2. Архітектура

```
┌─────────────────────────────────────────────────────────┐
│                    Cloudflare Edge                       │
│  ┌──────────────┐    ┌─────────────┐    ┌───────────┐  │
│  │ Pages (CDN)  │───▶│  _worker.js │───▶│  D1 (DB)  │  │
│  │  dist/       │    │  Nitro API  │    │ mesh-leads│  │
│  └──────────────┘    └──────┬──────┘    └───────────┘  │
└─────────────────────────────┼───────────────────────────┘
                              │
                    ┌─────────▼─────────┐
                    │  Google Gemini API │
                    └───────────────────┘
```

### Рендеринг

- **Статичні сторінки:** `/`, `/agreement` — prerender при збірці
- **SSR:** `/admin` — динамічний рендер, `index: false` (noindex)
- **API:** serverless functions у `server/api/`

### Nuxt 4

- `srcDir: app/` (стандарт Nuxt 4)
- `compatibilityVersion: 4`
- Nitro preset: `cloudflare_pages`

---

## 3. Сторінки

| Маршрут | Файл | Опис |
|---------|------|------|
| `/` | `app/pages/index.vue` | Головний лендінг |
| `/agreement` | `app/pages/agreement.vue` | Публічний договір (HTML з `app/content/agreement.uk.html`) |
| `/admin` | `app/pages/admin/index.vue` | Адмін-панель (захищена паролем) |

### Секції головної сторінки

1. `HeroSection` — hero з перевіркою адреси, A/B тест CTA
2. `TrustBar` — переваги довіри
3. `NetworkStats` — статистика мережі
4. `SpeedTestWidget` — тест швидкості
5. `AudienceBento` — сценарії (геймери, сім'я, бізнес)
6. `TariffGrid` — картки тарифів
7. `TariffCompare` — таблиця порівняння
8. `TariffCalculator` — калькулятор навантаження
9. `WhyMesh` — чому MESH
10. `ReviewsCarousel` — відгуки з API
11. `AiCopilot` — AI inline (desktop)
12. `FaqAccordion` — FAQ
13. `ConnectWizard` — форма підключення (3 кроки)

---

## 4. Layout-компоненти

| Компонент | Призначення |
|-----------|-------------|
| `AppHeader` | Фіксований header: навігація, мова, тема, «Особистий кабінет» |
| `AppFooter` | Контакти, навігація, соцмережі, посилання на договір |
| `MobileNav` | Виїжджаюче мобільне меню |
| `StickyCtaBar` | Sticky CTA на мобільних |
| `ScrollToTop` | Кнопка вгору з круговим прогрес-баром |
| `ScrollTopFabButton` | Кнопка scroll-to-top з SVG-кільцем прогресу |
| `LocaleToggle` | UA / RU / EN |
| `ThemeToggle` | Light / Dark |
| `AiCopilotFab` | FAB AI на мобільних |

### Навігація header

- Якорі: `#tariffs`, `#why-mesh`, `#faq`, `#ai-advisor`
- Маршрут: `/agreement`
- CTA: **Особистий кабінет** → `https://billing.mesh.org.ua:9443/` (нова вкладка)

### Scroll-to-top (сторінка договору)

Режим `show-home`:
- До scroll ≥ 300px: кнопка «домик» на місці scroll-to-top
- Після scroll ≥ 300px: home піднімається вгору, з'являється scroll-to-top знизу
- Круговий прогрес: `scrollY / (scrollHeight - innerHeight)`

---

## 5. i18n

**Модуль:** `@nuxtjs/i18n`  
**Стратегія:** `no_prefix` (без `/uk/`, `/ru/` у URL)  
**За замовчуванням:** `uk`  
**detectBrowserLanguage:** вимкнено — мова змінюється лише вручну

Файли: `i18n/locales/{uk,ru,en}.json`

Локалізований контент (тарифи, FAQ, audiences) — через `useLocalizedContent()` composable з fallback на статичні дані з `app/utils/`.

**Договір:** текст лише українською (`agreement.uk.html`). Переклади RU/EN — окремі HTML-файли за потреби.

---

## 6. Тема оформлення

**Composable:** `useTheme()` (`app/composables/useTheme.ts`)

- За замовчуванням: **dark**
- Збереження в `localStorage` (`theme`: `dark` | `light`)
- Blocking script у `nuxt.config.ts` — запобігає flash світлої теми
- CSS-змінні в `app/assets/css/main.css`, Tailwind `darkMode: 'class'`

### Design tokens

- Шрифти: Inter (body), Syne (display), JetBrains Mono (mono)
- Кольори: CSS custom properties `--mesh-*`
- Радіуси: `rounded-mesh`, `rounded-mesh-lg`, `rounded-mesh-xl`

---

## 7. Бізнес-логіка

### Тарифи (`app/utils/tariffs.ts`)

| ID | Назва | Ціна | Швидкість |
|----|-------|------|-----------|
| `econom` | Econom | 270 грн/міс | до 10 Mb/s |
| `standart` | Standart | 330 грн/міс | до 200 Mb/s |
| `premium` | Premium | 360 грн/міс | до 1 Gb/s |

### Зони покриття (`app/utils/coverage-zones.ts`)

Чугуїв та прилеглі НП: Малинівка, Стара/Нова Покровка, Башкирівка, Коробочкине, Василів Хутір, Есхар. Логіка в `checkAddressAvailability()`.

### A/B тест hero (`useHeroAbTest`)

Варіанти CTA зберігаються в localStorage, події відправляються в аналітику.

---

## 8. API

### `POST /api/leads`

Приймає заявку на підключення, перевіряє адресу, зберігає в D1.

```json
{
  "address": "м. Чугуїв, вул. …",
  "phone": "+380…",
  "name": "Ім'я",
  "tariff_id": "standart",
  "devices": 3,
  "notes": "…",
  "source": "connect"
}
```

### `GET /api/reviews`

Повертає опубліковані відгуки (`is_published = 1`).

### `POST /api/gemini`

AI-консультант. Rate limit: 20 запитів/год на IP.

```json
{
  "prompt": "Скільки пристроїв…",
  "type": "tariff"
}
```

`type`: `tariff` | `faq`

### `POST /api/analytics`

Запис події аналітики.

```json
{
  "event": "hero_cta_click",
  "payload": {},
  "sessionId": "…",
  "abVariant": "a",
  "page": "/"
}
```

### `GET /api/admin/dashboard`

Заголовок: `Authorization: Bearer <ADMIN_SECRET>`

Повертає: leads, events, funnel stats.

---

## 9. База даних (D1)

**Binding:** `DB`  
**Ім'я:** `mesh-leads`  
**Міграції:** `migrations/`

### Таблиці

**leads** — заявки на підключення  
**reviews** — відгуки клієнтів (seed data у `0002_reviews.sql`)  
**analytics_events** — події воронки

### Команди

```bash
# Локально (Wrangler Miniflare)
npm run db:migrate:local

# Продакшн
npm run db:migrate:remote
```

Перед першим remote-деплоєм оновіть `database_id` у `wrangler.toml`.

---

## 10. Аналітика

**Plugin:** `app/plugins/analytics.client.ts`  
**Composable:** `useAnalytics()`

Відстежувані події (приклади):
- `hero_view`, `hero_cta_click`
- `connect_step`, `connect_submit`
- `speed_test_start`, `speed_test_complete`
- `ai_tariff_submit`, `ai_faq_submit`

Дані зберігаються в D1, перегляд — `/admin`.

---

## 11. SEO та безпека

- `JsonLd.vue` — Schema.org (Organization, Service, FAQ)
- `server/routes/sitemap.xml.ts` — динамічний sitemap
- Open Graph / Twitter Cards у `nuxt.config.ts`
- Security headers у `routeRules`:
  - `X-Frame-Options: DENY`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy` — camera, microphone, geolocation вимкнено

---

## 12. Деплой — покроково

### Підготовка Cloudflare

1. Увійти: `npx wrangler login`
2. Створити D1: `npx wrangler d1 create mesh-leads`
3. Вставити `database_id` у `wrangler.toml`
4. Створити Pages project: `mesh-landing`
5. У Pages → Settings → Functions → D1 bindings: `DB` → `mesh-leads`
6. Додати Environment Variables:
   - `GEMINI_API_KEY` (secret)
   - `ADMIN_SECRET` (secret)
   - `NUXT_PUBLIC_SITE_URL` = `https://mesh.org.ua`
7. Міграції: `npm run db:migrate:remote`

### Деплой з CLI

```bash
npm run deploy
```

### Деплой через GitHub

1. Додати secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `GEMINI_API_KEY`
2. Push у `main` → автоматичний деплой

### Перевірка після деплою

- [ ] Головна сторінка відкривається
- [ ] `/agreement` — повний договір
- [ ] Форма підключення зберігає lead у D1
- [ ] AI-помічник відповідає
- [ ] `/admin` — вхід з ADMIN_SECRET
- [ ] Темна тема за замовчуванням
- [ ] Мова UA за замовчуванням

---

## 13. Чеклист реалізованих вимог

| Вимога | Статус |
|--------|--------|
| Тёмна тема за замовчуванням | ✅ |
| Українська мова за замовчуванням | ✅ |
| Повний публічний договір (`/agreement`) | ✅ |
| Посилання на договір у header і footer | ✅ |
| Scroll-to-top з круговим прогрес-баром | ✅ |
| Home + scroll-to-top на сторінці договору | ✅ |
| Кнопка «Особистий кабінет» у header | ✅ |
| i18n UA / RU / EN | ✅ |
| AI-помічник (Gemini) | ✅ |
| Форма підключення + D1 | ✅ |
| Аналітика + адмін-панель | ✅ |
| Cloudflare Pages деплой | ✅ |

---

## 14. Розширення (майбутнє)

- `agreement.ru.html` / `agreement.en.html` — юридичні переклади договору
- Оновлення `database_id` у `wrangler.toml` для продакшн D1
- Cloudflare Images для оптимізації фото аудиторій
- Email-нотифікації при нових заявках (Workers Email / webhook)

---

## 15. Контакти підтримки MESH

- Тел.: +38 (096) 686-04-28, +38 (095) 934-77-78, +38 (063) 123-63-33
- Email: tov.bpplus@gmail.com, service.mesh@gmail.com
- Адреса: м. Чугуїв, Харківська обл.