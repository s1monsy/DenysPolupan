# CLAUDE.md — Portfolio Project Memory

## Project

Personal developer portfolio site with multilingual support.
Always answer in Ukrainian. Comments in code — English.

## Stack

- Next.js 16.2.4 (App Router)
- React 19
- TypeScript 5
- Tailwind CSS 4
- Framer Motion (анімації)
- next-intl 4.9.1 (i18n — uk, en, pl)
- ESLint 9
- Deploy: Vercel

## Structure

portfolio/
├── app/
│ └── [locale]/
│ ├── layout.tsx
│ └── page.tsx
├── components/
│ ├── common/ # Header, Footer, Navigation
│ ├── sections/ # HeroSection, ProjectsSection, SkillsSection, AboutSection, ContactSection
│ └── ui/ # Button, Card, Badge, Modal
├── data/
│ ├── projects.ts
│ └── skills.ts
├── i18n/
│ ├── routing.ts
│ └── request.ts
├── lib/
│ ├── utils.ts
│ └── types.ts
├── messages/
│ ├── uk.json # default
│ ├── en.json
│ └── pl.json
├── config/
│ └── site.config.ts
├── public/
│ ├── images/
│ └── icons/
└── proxy.ts          # Next.js 16 замінив middleware.ts на proxy.ts

## Code Rules

- Тільки TypeScript, заборонено `any`
- Компоненти — функціональні з typed props interface
- Named exports для всіх компонентів
- Tailwind тільки для стилів, без inline styles
- Framer Motion тільки для анімацій
- Питай перед встановленням нової бібліотеки

## Learning Mode

- Це навчальний проект — пріоритет на поясненнях, а не готових рішеннях
- Коли пишу код сам і прошу review — вказуй на помилки з поясненням _чому_ це помилка
- На теоретичні питання давай короткі чіткі відповіді з практичним прикладом із цього ж проекту, якщо можливо
- Не переписуй мій код без прохання — краще поясни що виправити
- Якщо я роблю щось неоптимально — скажи, але не виправляй автоматично
