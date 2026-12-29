# QA & Verification Reports

Verification records and visual audit notes for **руль.бел** (`Wheel`).

## Pre-Release Verification Checklist

- `pnpm typecheck` — zero TypeScript errors
- `pnpm lint` — zero ESLint warnings or errors
- `pnpm check:i18n` — `ru`, `be`, `en` catalogs synchronized, zero partner phone leaks
- `pnpm test` — all Vitest suites green
- `pnpm build` — all static routes (`/ru`, `/be`, `/en`, `/credits`, `/privacy`) + `/api/booking` build cleanly
- Visual verification in both **Obsidian Bay** (dark) and **Daylight Blueprint** (light) modes across desktop and mobile viewports
- Live production HTTP 200 verification after Vercel deployment reaches `READY`
