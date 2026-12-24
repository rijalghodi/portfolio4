# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev          # dev server on :3000
pnpm build        # next build; postbuild runs next-sitemap
pnpm typecheck    # tsc --noEmit (no incremental)
pnpm lint         # Biome lint
pnpm lint:fix     # ESLint --fix, then Prettier --write
pnpm format       # Prettier --write
```

Use **pnpm** (the repo has `pnpm-lock.yaml`; the README's npm/yarn/bun options are boilerplate).

There is no test suite — no test runner is installed. Verify changes with `pnpm typecheck` plus the dev server.

`SKIP_ENV_VALIDATION=1` bypasses env validation for builds without a full `.env`.

### Linting is split across three tools

`biome.json`, `eslint.config.mjs`, and `.prettierrc` all exist and overlap. In practice:

- **Biome** — the linter invoked by `pnpm lint` (rule overrides: `noExplicitAny` off, several a11y rules off, unused vars/imports → warn). Its formatter is enabled with `lineWidth: 120`.
- **ESLint** — `next/core-web-vitals` plus `simple-import-sort` and `unused-imports`. The import-sort group order it enforces (side effects → `node:` → packages → `@/` and absolute → relative) is the convention across the codebase; match it when adding imports.
- **Prettier** — the actual formatter in use, `printWidth: 100`, double quotes, semicolons.

Prettier wins on formatting since it runs last in `lint:fix`. Don't run Biome's formatter against Prettier-formatted files — the 100 vs 120 line width will churn the diff.

## Architecture

Next.js 15 App Router portfolio for rijalghodi.dev. All content comes from **Sanity CMS**; this repo contains no Sanity Studio or schema (see the `archive-sanity-coupled` remote branch for the previously coupled setup).

### Content pipeline

`lib/sanity/sanity-utils.ts` is the single data-access layer — every GROQ query lives there, one exported async function per content need (`getProjects`, `getProjectBySlug`, `getArticles`, `getArticleBySlug`, `getLatestPinnedAbout`, `getExpereinces` — note the typo in that last name, it is the real export). Server Components call these directly; there is no API layer in front of Sanity.

Conventions in that file worth preserving:

- Queries project Sanity's shape into flat `snake_case` fields (`cover_image_url`, `icon_url`, `start_date`) via GROQ aliases. Page components then map `snake_case` → `camelCase` props when passing to section components — see `app/(with-layout)/page.tsx`.
- Return types come from `types/*.ts` (`IProject`, `IArticle`, `IAbout`, `IExperience`).
- Pagination is done with GROQ slice ranges interpolated into the query string (`[${start}...${end}]`), not Sanity params.
- Portable Text `content[]` blocks expand `_type == "code"` to `{ language, code, filename, highlightedLines }`. Rendering lives in `components/ui/portable-text-renderer/`, with heading extraction for the table of contents in `outline.ts`.
- `urlFor()` wraps `@sanity/image-url`. Remote images are also whitelisted in `next.config.mjs` (`cdn.sanity.io`, `dev.to`).

### Rendering and revalidation

Pages are static by default. **Every `export const revalidate` is currently commented out** (search for `// export const revalidate = 7 * 24 * 60 * 60`) — there is no time-based ISR, so content refreshes only on redeploy or manual revalidation. Don't assume stale content is a bug before checking this.

Manual revalidation is the owner-only path:

1. `POST /api/login` with the shared `AUTH_PASSWORD` → signs a 7-day JWT, sets the `rijalghodi.dev.token` cookie (LRU-based rate limit of 10 requests per IP per 5 min).
2. `components/elements/revalidate-affix.tsx` renders a floating Revalidate button, but only when that cookie is readable client-side. It's mounted globally in `app/(with-layout)/layout.tsx`.
3. `POST /api/revalidate` verifies the JWT and calls `revalidatePath(path)` for the submitted path.

This is a single-user auth scheme, not real multi-user auth: there is no middleware, and `/dashboard` is a client component whose only content is a logout button. The cookie is intentionally non-`HttpOnly` so the affix can detect it.

### Route structure

All pages live in the `(with-layout)` route group, which supplies `Header` / `Footer` / `RevalidateAffix` and the page padding. `app/layout.tsx` holds fonts, Google Analytics, and the provider stack: `ThemeProvider` → `ReactQueryProvider` → `AOSInit` → `ContactFormProvider`, plus `Toaster`.

`[slug]` routes export `generateMetadata` that spreads `metadata` from `lib/brand.ts` and overrides title/description/OG image from the fetched document. There is no `generateStaticParams` anywhere — dynamic routes render on first request and are then cached.

`lib/brand.ts` is the single source for site name, author, keywords, and base metadata. Change site-wide SEO there, not in individual pages.

### Component layers

- `components/ui/` — shadcn/ui primitives (configured in `components.json`, icon library `tabler-react`) *mixed with* bespoke visual-effect components (`spotlight*`, `meteors`, `shooting-stars`, `stars-background`, `sparkles`, `glowing-effect`, `moving-border`, `north-star`). Treat the effect components as app-owned; `pnpm dlx shadcn add` will not touch them but they sit in the same folder.
- `components/elements/` — composed, app-specific pieces (header, footer, cards, contact form).
- `components/sections/` — full homepage sections, each taking already-mapped camelCase props.

`data/` holds hardcoded content that is deliberately *not* in Sanity: nav menu, tech stack, contact email, experience fallbacks.

### Styling

Tailwind 3 with CSS variables in `app/globals.css`. The palette extends the usual shadcn tokens with `silent` and `primary-hover` / `muted-hover` / `silent-hover` variants. Dark mode is effectively forced — `<html data-theme="dark">` and `<body class="dark">` are hardcoded in the root layout, and `contexts/theme-context.tsx` keeps a `toggleTheme` that mutates the DOM directly but persists nothing (its localStorage logic is commented out as deprecated). `next-themes` is installed but unused. Don't assume light mode works.

SVG imports are compiled by `@svgr/webpack` (see `next.config.mjs`).

## Environment variables

`lib/env.ts` (`@t3-oss/env-nextjs` + Zod) validates: `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_GA_ID`, `AUTH_PASSWORD`, `JWT_SECRET`.

`EMAIL_NAME` and `EMAIL_PASS` (Gmail SMTP for `/api/contact`) are read straight from `process.env` and are **not** in the schema — a missing value fails at runtime on form submit rather than at build. Add new variables to `lib/env.ts`, both the schema and `runtimeEnv`.

Sanity reads use `useCdn: false` (`lib/sanity/client-config.ts`), so every fetch hits the API directly.

## Unused dependencies

Confirmed installed but imported nowhere in `app/`, `components/`, `lib/`, `hooks/`, `contexts/`, `data/`: `typed.js`, `@react-three/fiber`, `styled-components`, `axios`. `@react-three/fiber` v8 in particular pins the project to React 18. `@tsparticles/*` is used only by `components/ui/sparkles.tsx`.

`aos` is used widely (17 files) — it is the scroll-reveal mechanism, initialized by `contexts/aos-init.tsx` with its CSS imported in the root layout. `motion` (v12) is used for the richer effect components. Both are live; don't remove either without migrating the call sites.
