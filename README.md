# Denys Polupan — Portfolio

Personal developer portfolio with multilingual support.

**Live:** [denys-polupan.vercel.app](https://denys-polupan.vercel.app)

## Stack

- **Next.js 16** — App Router, SSG
- **React 19**
- **TypeScript 5**
- **Tailwind CSS 4**
- **shadcn/ui and Radix UI** — shared UI components styled for Studio
- **Framer Motion** — animations
- **next-intl 4** — Ukrainian and English localization
- **Vercel** — deployment

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Structure

```
src/
├── app/
│   ├── globals.css
│   ├── robots.ts
│   ├── sitemap.ts
│   └── [locale]/
│       ├── layout.tsx
│       ├── page.tsx
│       ├── not-found.tsx
│       ├── opengraph-image.tsx
│       ├── metadata.ts
│       └── [...not-found]/page.tsx
├── components/
│   ├── layout/       # Header, Footer, ThemeScript, RevealObserver
│   ├── sections/     # Hero, About, Projects, Skills, Contact
│   └── ui/           # cards, icons, shared components
├── config/
│   └── site.config.ts
├── data/
│   ├── projects.ts
│   ├── skills.ts
│   └── experience.ts
├── i18n/
│   ├── routing.ts
│   └── request.ts
├── lib/
│   ├── utils.ts
│   └── types/
└── messages/
    ├── ua.json
    └── en.json
```

## Localization

Ukrainian (`/ua`) is the default locale. English is available at `/en`.

## Customization

| What | Where |
|------|-------|
| Name, links, socials | `src/config/site.config.ts` |
| Projects | `src/data/projects.ts` |
| Skills | `src/data/skills.ts` |
| Experience | `src/data/experience.ts` |
| Translations | `src/messages/*.json` |
| Images | `public/images/` |
