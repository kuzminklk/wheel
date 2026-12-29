# 0001. Next.js 16 App Router and `next-intl` 4 trilingual static routing

- **Status:** Accepted
- **Date:** 2026-12-30

## Context

`руль.бел` serves drivers in Hrodna, Belarus and must be available in Russian (`ru`, default), Belarusian (`be`), and English (`en`), with strong local SEO (`AutoRepair` + `FAQPage` JSON-LD, canonical URLs, `hreflang` alternates, fast TTFB) and shared engineering conventions with sibling Digital Belarus projects (`digital-belarus`, `happy-people`, `arcanum`).

## Decision

Use Next.js 16 App Router with React 19, strict TypeScript, and `next-intl` 4 configured with `localePrefix: 'always'`, `defaultLocale: 'ru'`, and `localeCookie: false` via `src/proxy.ts`. Store all user-facing copy in `messages/{ru,be,en}.json` and enforce schema/placeholder parity plus partner-phone leak prevention via `scripts/check-i18n.mjs`.

## Consequences

- Every locale page (`/ru`, `/be`, `/en`, `/credits`, `/privacy`) statically pre-renders at build time for instant delivery on Vercel.
- Zero cookies are set for locale switching; the URL path is the single source of truth for language and SEO.
- Any copy edit must update all three message files together so `pnpm check:i18n` passes.
