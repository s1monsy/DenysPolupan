# Денис Полупан — портфоліо

Персональне портфоліо fullstack-розробника з проєктами, стеком, комерційним досвідом і контактами. Українська версія відкривається за `/ua`, англійська — за `/en`. Коренева адреса перенаправляє на `/ua`.

[Відкрити портфоліо](https://denys-polupan.vercel.app)

## Локальний запуск

Потрібні Node.js **20.9 або новіший** та npm. Сайт запускається без додаткових змінних середовища.

```bash
npm ci
npm run dev
```

Відкрий [українську версію](http://localhost:3000/ua) або [англійську версію](http://localhost:3000/en).

## Стек

Next.js 16 з App Router, React 19 і TypeScript 5. Для інтерфейсу використовуються Tailwind CSS 4, shadcn/ui та Radix UI, для анімацій — Framer Motion і Canvas. Переклади завантажує next-intl. Сайт розгортається на Vercel.

## Структура проєкту

```text
src/
├── app/
│   ├── globals.css           # Точка входу для Tailwind і стилів секцій
│   └── [locale]/             # Layout, головна, 404 і маршрут Open Graph
├── components/
│   ├── layout/               # Шапка, футер, годинник і зимова прикраса
│   ├── pages/                # Вміст сторінки 404
│   ├── sections/             # Вступ, проєкти та блок «Про мене»
│   ├── seo/                  # Розмітка Open Graph-зображення
│   └── ui/                   # Спільні компоненти, іконки й рій
├── config/                    # Налаштування портфоліо
├── data/                      # Проєкти, стек, досвід і дані локацій
├── i18n/                      # Конфігурація локалей і завантаження перекладів
├── lib/                       # Типи, метадані, логіка рою, теми й локацій
├── messages/                  # Українські й англійські тексти
├── styles/                    # Стилі шапки, футера, сторінок, секцій і руху
└── proxy.ts                   # Маршрутизація мов через next-intl
public/                        # Фавікон і зображення
```

`src/app/[locale]/page.tsx` збирає вступ, галерею проєктів, блок «Про мене» зі стеком і хронологією досвіду та контактний футер. На 404 відображається компактний футер із копірайтом і кнопкою нагору.

## Де оновлювати контент

| Що оновлюємо | Де редагувати |
| --- | --- |
| Контакти, соцмережі, формати роботи й країна | [src/config/site.config.ts](src/config/site.config.ts) |
| Проєкти, посилання й скриншоти | [src/data/projects.ts](src/data/projects.ts), [public/images/projects/](public/images/projects/) |
| Категорії та порядок технологій у стеку | [src/data/skills.ts](src/data/skills.ts) |
| Кольори й іконки технологій у рої | [src/styles/sections/about.css](src/styles/sections/about.css), [public/images/skill-icons.svg](public/images/skill-icons.svg) |
| Записи досвіду й число років на плашці | [src/data/experience.ts](src/data/experience.ts) |
| Тексти та описи проєктів і досвіду | [src/messages/ua.json](src/messages/ua.json), [src/messages/en.json](src/messages/en.json) |
| Фавікон і картинка для прев’ю посилання | [public/favicon.png](public/favicon.png), [src/components/seo/OpenGraphCard.tsx](src/components/seo/OpenGraphCard.tsx) |

У стеку всі вибрані технології категорії відображаються одразу. Порядок задається списком у `skills.ts`. Для нового проєкту або запису досвіду додай тексти з тим самим ID в обох локалях.

## Резюме та прев’ю посилань

Кнопка резюме відкриває PDF із Vercel Blob. Стара адреса `/resume.pdf` перенаправляє на той самий файл. Щоб оновити CV без деплою, заміни файл у Blob за тією самою адресою. Якщо адреса змінилася, онови `resumeUrl` у конфігурації сайту.

Обидві локалі мають власні метадані й Open Graph-прев’ю. Налаштування зберігаються в [src/lib/seo/](src/lib/seo/). Сторінки віддають `noindex` і доступні за прямим посиланням.

## Перевірки

```bash
npm run lint
npx tsc --noEmit
npm run build
```

Після збірки командою `npm run start` можна запустити production-версію локально. Правила роботи над проєктом описані в [AGENTS.md](AGENTS.md).
