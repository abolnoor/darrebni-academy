# Darrebni Academy (practice project)

A bilingual training platform — Arabic first (RTL) and English — built to practise the
Next.js App Router, React 19 and Mantine, the stack used for university and chamber-of-commerce
training platforms.

## Features

- **Course catalog** with server-side search kept in the URL (`/ar/courses?q=react`). A plain GET
  form: works without client JavaScript.
- **Course pages** pre-rendered for both locales with `generateStaticParams` and per-locale metadata
  (`hreflang` alternates).
- **Lesson progress** saved with a Server Action. The checkbox uses `useOptimistic`, so it responds
  instantly while the server stays the source of truth; the page is revalidated afterwards.
- **Quiz** with type-safe state (a discriminated union), translated into Arabic and English.
- **Progress dashboard** with locale-aware number formatting.
- **Admin "new course" form** using `useActionState`, validated with zod **on the server**.
- **Arabic and English** with next-intl: locale routing in `proxy.ts`, `lang` and `dir` on `<html>`,
  Mantine `DirectionProvider`, ICU plurals (Arabic has six plural forms).

## Architecture

```text
messages/              ar.json, en.json
src/
  app/[locale]/        routes only: layout, courses, courses/[slug], dashboard, admin/courses/new
  features/courses/    actions.ts (Server Actions), schemas.ts (zod), progress.ts (pure logic)
  server/data.ts       in-memory data, server-only (stand-in for a real API or database)
  i18n/                routing, navigation, request config
  proxy.ts             locale detection and redirects (Next.js 16 name for middleware)
  theme.ts             Mantine theme
```

- Server Components by default. Client components only where there's interaction:
  `LessonToggle`, `Quiz`, `CourseForm`, `CourseCard`, `NavLink`, `Providers`.
- Fonts are self-hosted from npm (`@fontsource-variable/alexandria`, `@fontsource-variable/inter`).

## Quality

| Check                                               | Command             |
| --------------------------------------------------- | ------------------- |
| Type check (strict)                                 | `npm run typecheck` |
| Lint                                                | `npm run lint`      |
| Unit and component tests (Vitest + Testing Library) | `npm test`          |
| End-to-end tests in both locales (Playwright)       | `npm run test:e2e`  |

CI runs all of them on every pull request (`.github/workflows/ci.yml`).

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000 — it redirects to `/ar/courses`. Use the language link to switch.

For end-to-end tests, install the browser once: `npx playwright install chromium`.

## Limits (by design, for a practice project)

- Data and progress live in server memory and reset on restart.
- There is no authentication: a fixed demo user stands in for the logged-in user. The Server
  Actions mark where session and admin-role checks go.
- Quiz answers are checked in the browser; a real exam would score on the server.

## Next steps

- Real authentication (SSO for universities) and a database.
- Cache Components (`'use cache'`) for course content, with personal progress streamed in `<Suspense>`.
- Accessibility audit with axe in the Playwright tests.
