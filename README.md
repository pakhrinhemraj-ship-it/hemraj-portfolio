# Hemraj Pakhrin — Portfolio

A modern, fully responsive portfolio built with **Next.js App Router**, **TypeScript**, **React**, and **Tailwind CSS v4**. This project is a migration of the original static HTML/CSS portfolio, preserving its content, imagery, visual identity, and navigation while improving structure, accessibility, performance, and SEO.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| UI | React 19 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS v4 via `@tailwindcss/postcss` |
| Fonts | `next/font` — Manrope + Sora |
| Icons | Small inline SVG components (no icon CDN) |
| SEO | Metadata API, Open Graph, JSON-LD, sitemap, robots, manifest |

### About Vite

Vite is **not used**. Next.js is a full-stack framework with its own bundler (Turbopack by default in Next.js 16), so Vite is not compatible as the application bundler. Adding Vite would duplicate the build pipeline. Turbopack provides the fast development/build experience that Vite is typically used for.

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run the TypeScript compiler without emitting files |

## Project structure

```text
portfolio-next/
├── .github/
│   └── workflows/
│       └── ci.yml                 # Lint, typecheck, and build on push/PR
├── public/
│   └── og-image.png               # 1200×630 social preview image
├── src/
│   ├── app/
│   │   ├── apple-icon.png         # Apple touch icon
│   │   ├── globals.css            # Tailwind v4 theme, base styles, utilities
│   │   ├── icon.svg               # Favicon
│   │   ├── layout.tsx             # Root layout, fonts, metadata, header/footer
│   │   ├── manifest.ts            # Web app manifest
│   │   ├── not-found.tsx          # Custom 404 page
│   │   ├── page.tsx               # Home page composition + JSON-LD
│   │   ├── robots.ts              # robots.txt
│   │   └── sitemap.ts             # sitemap.xml
│   ├── assets/
│   │   └── hemraj-pakhrin.jpg     # Optimized portrait (static import + blur)
│   ├── components/
│   │   ├── layout/
│   │   │   ├── footer.tsx
│   │   │   └── header.tsx         # Accessible responsive navigation
│   │   ├── sections/
│   │   │   ├── about.tsx
│   │   │   ├── contact.tsx
│   │   │   ├── education.tsx
│   │   │   ├── hero.tsx
│   │   │   ├── projects.tsx
│   │   │   └── skills.tsx
│   │   └── ui/
│   │       ├── button-link.tsx
│   │       ├── icons.tsx
│   │       └── section.tsx
│   ├── data/
│   │   └── portfolio.ts           # Single source of truth for site content
│   ├── lib/
│   │   ├── site.ts                # Canonical URL helpers
│   │   └── utils.ts               # Small class-name helper
│   └── types/
│       └── portfolio.ts           # Shared TypeScript types
├── .env.example
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── README.md
└── tsconfig.json
```

## Editing content

- **Text, links, education, skills, projects, contact details:** `src/data/portfolio.ts`
- **Portrait:** replace `src/assets/hemraj-pakhrin.jpg` (keep the same filename or update the import in `src/components/sections/hero.tsx`)
- **Colors, fonts, animations:** `src/app/globals.css` (`@theme` block)
- **Social preview image:** replace `public/og-image.png` (1200×630 recommended)
- **Favicon / Apple icon:** `src/app/icon.svg` and `src/app/apple-icon.png`
- **Canonical URL:** set `NEXT_PUBLIC_SITE_URL` in `.env.local`

## Architecture notes

- **Server-first:** every section is a React Server Component; only the header is a client component because it needs the mobile menu, active-section tracking, and scroll state.
- **Reusable sections:** `Section` owns the shared section heading, spacing, and background treatment. Content is rendered from typed data.
- **Tailwind v4:** CSS-first configuration with `@theme` tokens; no `tailwind.config.ts` is required.
- **Images:** the portrait is imported statically, so Next.js provides dimensions, blur placeholder, and optimization automatically.
- **Accessibility:** skip link, semantic landmarks, heading hierarchy, visible focus rings, 44px+ touch targets, `aria-expanded`/`aria-controls` mobile menu, Escape-to-close, `aria-current` navigation state, and reduced-motion support.
- **SEO:** canonical URL, Open Graph/Twitter cards, Person + WebSite JSON-LD, `sitemap.xml`, `robots.txt`, manifest, theme color, and descriptive alt text.
- **Performance:** no icon-font CDN, no client-side UI libraries, self-hosted fonts, one optimized image, and minimal JavaScript.

## Deployment

### Vercel (recommended)

1. Push the project to a Git repository.
2. Import it into Vercel.
3. Add `NEXT_PUBLIC_SITE_URL` with your production URL.
4. Deploy.

### Other platforms

Any platform that supports Next.js (Node.js 20.9+) works. Set `NEXT_PUBLIC_SITE_URL` at build time so metadata and the sitemap point to the correct domain.

> The original static portfolio at `../Portfolio` has not been modified or removed.

## License

This is a personal portfolio project. All rights reserved.
