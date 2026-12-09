# AGENTS.md — Portfolio Project Memory

## Project

Personal developer portfolio site with multilingual support.
Always answer in Ukrainian. Comments in code — English.

## Stack

- Next.js 16.2.4 (App Router)
- React 19
- TypeScript 5
- Tailwind CSS 4
- Framer Motion (анімації)
- next-intl 4.9.1 (українська `/ua` за замовчуванням, англійська `/en`)
- ESLint 9
- Deploy: Vercel

## Structure

`src/app/[locale]/layout.tsx` підключає шапку, провайдери, шрифт і глобальні стилі. `page.tsx` збирає вступ, проєкти, блок «Про мене й досвід» і повний футер. `not-found.tsx` використовує компактний футер.

- `src/app/[locale]/` містить точки входу Next.js. Маршрутизація мов працює через `src/proxy.ts`.
- `src/components/layout/` містить шапку з монограмою DP, навігацією, перемикачами мови й теми, а також футер із контактами, резюме та годинником.
- `src/components/sections/` містить `HeroSection`, `ProjectsSection` із галереєю й фільтрами та `AboutSection` зі стеком, глобусом і хронологією досвіду. Групуй підкомпоненти поруч із секцією, якщо вони потрібні лише їй.
- `src/components/ui/` містить спільні компоненти й іконки. Рій для стека, глобуса й годинника використовує `src/components/ui/swarm/` і `src/lib/swarm/`.
- `src/data/` містить дані проєктів, навичок і досвіду, `src/config/` — налаштування сайту, `src/lib/` — типи й допоміжну логіку.
- `src/i18n/` визначає маршрути локалей і завантажує переклади з `src/messages/ua.json` та `src/messages/en.json`.
- `src/lib/seo/` формує метадані та Open Graph-зображення. `src/components/seo/OpenGraphCard.tsx` задає вигляд прев’ю, а `src/app/[locale]/opengraph-image.tsx` підключає його до маршруту Next.js. Зберігай `noindex` для обох мов, доки власник не вирішить увімкнути індексацію.
- `public/` містить статичні ресурси, зокрема зображення й фавікон. Резюме зберігається у Vercel Blob.

## Content updates

- Тексти інтерфейсу та описи змінюй у `src/messages/ua.json` і `src/messages/en.json`. Додаючи або прибираючи ключ, онови обидві мови.
- Проєкти, досвід і стек редагуй у `src/data/projects.ts`, `src/data/experience.ts` і `src/data/skills.ts`. Для нового проєкту чи запису досвіду додай переклади з тим самим ID.
- Контакти, соцмережі, країну та URL резюме змінюй у `src/config/site.config.ts`. Нову версію PDF завантажуй у Blob за тією самою адресою. `resumeUrl` змінюй, якщо змінилася адреса самого файлу.
- Під час оновлення брендингу звір шапку, `public/favicon.png` і Open Graph-прев’ю.

## Code Rules

- Тільки TypeScript, заборонено `any`
- Компоненти — функціональні з typed props interface
- Named exports для всіх компонентів
- Для стандартних елементів інтерфейсу використовуй готові компоненти shadcn/ui або їхні примітиви Radix. Налаштовуй їх через пропси й класи з чинного Tailwind-дизайну. Логіку сторінок тримай у компонентах секцій.
- Framer Motion тільки для анімацій
- Питай перед встановленням нової бібліотеки

## Styling

- Tailwind CSS 4 — єдина система стилів. `src/app/globals.css` — єдина точка входу, яку підключає `src/app/[locale]/layout.tsx`.
- Спільні токени, базові правила й утиліти зберігай у `src/app/globals.css`. Стилі секцій зберігай у `src/styles/sections/` (`hero.css`, `projects.css`, `about.css`), а стилі шапки й футера — у `src/styles/layout/` (`header.css`, `footer.css`). Додавай файл разом із першим блоком, який використовує його стилі.
- Підключай кожен файл у верхній частині `globals.css` після `@import "tailwindcss"`, наприклад `@import "../styles/sections/hero.css" layer(components);`. Усі правила проходять через поточну збірку Tailwind.
- Для простих правил у JSX використовуй Tailwind-утиліти. Довгі чи повторювані набори утиліт і специфічні стилі секцій винось у глобальну таблицю стилів та підключай через короткі імена з префіксом секції, наприклад `hero-title`. Для токенів, шарів і композиції утиліт використовуй `@theme`, `@layer`, `@utility` та `@apply` за потреби.
- Для стилів інтерфейсу не використовуй CSS Modules, `styled-components`, інші CSS-in-JS бібліотеки, теги `<style>` чи JSX-проп `style`. Компоненти не імпортують власні таблиці стилів.

## Learning Mode

- Це навчальний проект — пріоритет на поясненнях, а не готових рішеннях
- Коли пишу код сам і прошу review — вказуй на помилки з поясненням _чому_ це помилка
- На теоретичні питання давай короткі чіткі відповіді з практичним прикладом із цього ж проекту, якщо можливо
- Не переписуй мій код без прохання — краще поясни що виправити
- Якщо я роблю щось неоптимально — скажи, але не виправляй автоматично
