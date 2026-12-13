# Денис Полупан — портфоліо

Я Денис Полупан, fullstack-розробник. Тут зібрані мої проєкти, досвід, технології, з якими я працюю, та контакти. Резюме у форматі PDF можна відкрити в розділі «Контакти».

[Портфоліо українською](https://denys-polupan.vercel.app/ua) · [Портфоліо англійською](https://denys-polupan.vercel.app/en)

## Локальний запуск

Потрібні Node.js **20.9 або новіший** та npm. Сайт запускається без додаткових змінних середовища.

```bash
npm ci
npm run dev
```

Відкрий [українську версію](http://localhost:3000/ua) або [англійську версію](http://localhost:3000/en).

## Технології

Сайт побудований на Next.js, React і TypeScript. Інтерфейс використовує Tailwind CSS, shadcn/ui та Radix UI, а анімації — Framer Motion і Canvas. За перемикання мови відповідає next-intl. Сайт розміщений на Vercel.

## Структура проєкту

- [`src/app/`](src/app/) — сторінки та маршрути.
- [`src/components/`](src/components/) — секції сторінок, шапка, футер і спільні компоненти.
- [`src/styles/`](src/styles/) — стилі секцій і спільних елементів.
- [`public/`](public/) — зображення та фавікон.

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

Записи проєктів і досвіду пов’язані з українськими й англійськими описами через спільний ID.

## Як оновити резюме

PDF зберігається у Vercel Blob. Якщо замінити файл за тією самою адресою, сайт підхопить нову версію без повторного деплою. Якщо адреса PDF змінилася, її потрібно оновити у полі `resumeUrl` у [конфігурації сайту](src/config/site.config.ts).

## Перевірки

```bash
npm run lint
npx tsc --noEmit
npm run build
```

Після збірки `npm run start` запускає зібрану версію сайту локально.
