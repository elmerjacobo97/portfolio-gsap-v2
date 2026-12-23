# Repository Instructions

## Toolchain

- This is one Next.js `16.5.1` App Router app. Use `pnpm`; `pnpm-lock.yaml` and `pnpm-workspace.yaml` are authoritative. `README.md` documents setup and the project structure.
- Before changing Next.js APIs, read the matching guide under `node_modules/next/dist/docs/`; this project uses Next 16 conventions.
- Run `pnpm dev` for local development at `http://localhost:3000`. Run `pnpm lint` and `pnpm exec tsc --noEmit` for focused checks; full verification is `pnpm lint && pnpm exec tsc --noEmit && pnpm build`.
- There is no test script or automated test suite. Do not assume Jest, Vitest, or Playwright commands exist.

## Routing And Content

- `src/app/[locale]/layout.tsx` is the root layout (document, fonts, providers); there is intentionally no `src/app/layout.tsx`. The site chrome (nav, footer, command palette) lives in `src/app/[locale]/(site)/layout.tsx`; every public page sits inside `(site)`, while standalone pages such as `[locale]/newsletter/{confirm,unsubscribe}` live outside it and render without the chrome. Locales are `/es` and `/en`; `src/proxy.ts` negotiates `Accept-Language` for `/`, `/about`, `/blog`, `/blog/:slug*`, `/resources`, and `/resources/:slug*` (`307` with `Vary: Accept-Language`, fallback `es`) while letting static files with extensions (e.g. `/resources/*.pdf`) pass through untouched.
- App Router `params` are promises. Preserve existing async route signatures and `await params` usage.
- Preserve `src/app/[locale]/(site)/[...rest]/page.tsx`, `[locale]/(site)/not-found.tsx`, and `src/app/global-not-found.tsx`: together they keep invalid and deep unknown paths inside the intended styled 404 flow.
- Home composition is `src/app/[locale]/(site)/page.tsx`; project and professional-experience records live in `src/features/portfolio/data/projects.ts` and render directly on the home page. There is no project-detail route; the locale switcher swaps only the first path segment.
- Portfolio content records live in `src/features/portfolio/data/`; site-wide public configuration lives in `src/shared/lib/site.ts`. `src/shared/i18n/dictionary.ts` derives the `Dictionary` shape from `dictionaries/es.ts`; update `en.ts` with every dictionary change.
- Blog articles stay in root `content/blog/{es,en}/` and interactive resource cheatsheets stay in `content/resources/`; `src/features/blog/services/posts.ts` and `src/features/portfolio/services/resource-guides.ts` read them relative to `process.cwd()` and are server-only.
- Testimonials, their data, and both translations are retained. Keep the import and render commented in the home page until explicitly requested otherwise.

## Source Structure

- `src/app/` owns routes, layouts, metadata, server reads, and route composition. Route-private UI lives in `_components/`, including the site's JSON-LD.
- `src/features/{portfolio,contact,blog}/` owns each feature's components and supporting data, actions, or services. Features import their own modules and `src/shared/`, never another feature.
- `src/shared/` owns reusable layout, motion, UI, internationalization, and infrastructure. It never imports features. `PageHeader` (back link, `h1`, lead) opens every internal page; `SectionHeader` is only for home sections.
- Use direct imports through `@/features/...` and `@/shared/...`; `@/*` resolves to `src/*`. Use `kebab-case` filenames except Next.js reserved names. Create directories only for real code.
- Keep `public/`, `content/`, environment files, and tool configuration at the project root. Use only `src/app/`: a root `app/` directory takes precedence even when empty.

## Motion And Styling

- Animations use `framer-motion` wrapped in `MotionProvider` (`src/shared/components/motion/motion-provider.tsx`) with `<LazyMotion features={domAnimation} strict>` and `<MotionConfig reducedMotion="user">`. Always import `m` (not full `motion`) so `LazyMotion strict` keeps the client bundle minimal.
- Shared motion tokens live in `src/shared/lib/motion.ts` (`MOTION_EASE = [0.22, 1, 0.36, 1]`, durations, delays, and reduced-motion helpers). Prefer `<Reveal>` for copy/mixed/card groups and `<MediaReveal>` for standalone media (`src/shared/components/motion/reveal.tsx`); keep entrances non-overlapping, avoid blur/rotation/horizontal travel/bounce, and preserve `prefers-reduced-motion` behavior.
- Scrolling is 100% native (no scroll-jacking wrapper). Modal `<dialog>` elements synchronize with `useModalDialog` (`src/shared/lib/use-modal-dialog.ts`) for open/close state and ref-counted background scroll locking.
- Internal links use `TransitionLink` (`src/shared/components/motion/transition-link.tsx`) for instant route navigation and native smooth scrolling on same-document `#hash` anchors (respecting `prefers-reduced-motion`).
- Tailwind v4 tokens and custom utilities live in `src/app/globals.css`. Keep `@theme static`, use semantic color aliases, and keep the `GeistPixel.variable` class (from `geist/font/pixel/variable`, `--font-geist-pixel`) on `<html>`.
- `DESIGN.md` documents the implemented visual tokens and interaction rules; consult it before changing frontend styling.

## Contact Form

- For mail-enabled local development, run `cp .env.example .env.local` and set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and a domain-verified `CONTACT_FROM_EMAIL`. `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_CAL_LINK` (es) and `NEXT_PUBLIC_CAL_LINK_EN` (en, one Cal.com event type per locale) are public values; `src/shared/lib/site.ts` provides defaults.
- `next.config.ts` caps Server Action bodies at `64kb`. `src/features/contact/actions/contact.ts` keeps request headers, validation, and rate limiting in the action and intentionally does not revalidate the statically generated page.
- `src/features/contact/utils/rate-limit.ts` is an in-memory, per-instance speed bump, not durable distributed enforcement.

## Git Workflow

Git workflow: direct
Git host: github
Base branch: main

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
