# AGENTS.md

## Goal

Maintain and extend **«руль.бел»** (`Wheel`) — a trilingual (`ru` default, `be`, `en`) website for a specialised steering rack repair and restoration workshop in Hrodna, Belarus (`53.6694°N 23.8131°E`). The site statically pre-renders localized pages (`/{locale}`, `/{locale}/credits`, `/{locale}/privacy`) alongside a stateless `POST /api/booking` endpoint for free diagnostic appointment requests.

Service facts are sourced from partner service `рейки.бел` (15 years focused exclusively on steering racks, up to 60% cheaper than a new rack, 6-month warranty, old rack trade-in, OEM-grade parts, free five-step diagnostics, safety warning, 6 FAQ items), while all contact details belong strictly to this Hrodna workshop (`+375 33 669-43-39`, `tel:+375336694339`, Viber, Telegram). **Never invent** street addresses, opening hours, legal entity details (УНП), customer reviews, or fixed BYN repair prices. **Never allow** the partner service's phone number (`+375333429593`) into code, catalogs, or JSON-LD.

## Stack

- Next.js 16 App Router, React 19, TypeScript strict, Turbopack.
- `next-intl` 4 (`localePrefix: 'always'`, `defaultLocale: 'ru'`, `localeCookie: false`). Routing middleware lives in `src/proxy.ts`.
- Hand-written CSS Modules and CSS custom properties (`src/styles/{tokens,base,components}.css`). No Tailwind, no UI component library, no external runtime icon/animation packages.
- Self-hosted Google Fonts via `next/font/google` (`latin`, `cyrillic`, `cyrillic-ext` subsets so Belarusian `ў` and `і` render natively): **Manrope** (display & monumental wordmarks), **Inter** (body & UI), **JetBrains Mono** (technical brackets `[01]`, coordinates, phone numbers).
- Reproducible Python 3 + Pillow asset pipeline (`scripts/process-images.py`, `scripts/generate-brand-assets.py`, `scripts/generate-og.py`) generating dual-theme WebP hero plates, crimson-duotone WebP workshop plates, geometric icons, and per-locale Open Graph PNGs.
- Vitest for pure logic (`src/lib/booking.ts`, `src/lib/seo.ts`) plus `scripts/check-i18n.mjs` for trilingual parity and partner-phone leak detection.
- Deployment: Vercel (`kuzminklk-projects`), standalone repository `kuzminklk/wheel`.

## Commands

```bash
pnpm dev                                  # local dev server (/ redirects to /ru)
pnpm build                                # production build, all three locales statically pre-rendered
pnpm start                                # serve production build locally
pnpm typecheck                            # tsc --noEmit
pnpm lint                                 # eslint .
pnpm check:i18n                           # ru/be/en catalog parity & leak guard
pnpm test                                 # vitest run
pnpm check                                # typecheck + lint + check:i18n + test
pnpm format                               # prettier --write .
pnpm format:check                         # prettier --check .
python3 scripts/process-images.py         # regenerate dual-theme hero & crimson-duotone plates
python3 scripts/generate-brand-assets.py  # regenerate favicon.svg, favicon.ico, icon.png, apple-icon.png
python3 scripts/generate-og.py            # regenerate per-locale Open Graph PNGs
```

## Conventions

**Language policy.** User-facing copy is Russian, Belarusian, and English. Code, comments, commits, `README.md`, `AGENTS.md`, and all `docs/` files are written in English. `messages/ru.json` is the source catalog; `be.json` (literary Belarusian with proper `ў`, `і`, `ё`) and `en.json` mirror its exact key structure and array lengths.

**Content belongs in `messages/`.** Do not hardcode user-facing text in components. Structured lists (stats, symptoms, benefits, diagnostic steps, FAQ, privacy sections) are read via `t.raw()` and typed locally. Language-independent constants (phone, messenger URLs, coordinates, studio links) live in `src/lib/site.ts`.

**Structure and styling.** One section per file in `src/components/sections/`, paired with a colocated `.module.css` file. Compose shared primitives from `src/styles/components.css` (`.container`, `.section`, `.section-title`, `.highlight-block`, `.btn`, `.btn-primary`, `.btn-accent`, `.btn-outline`, `.index-badge`, `.tag-invert`, `.tag-outline`). Always reference semantic tokens from `src/styles/tokens.css`; never hardcode colours or border radii inside component styles.

**Design rules — "Precision Crimson Chassis" (DriveElectro-inspired, Dual Theme).**

- Dual themes controlled via `html[data-theme='dark'|'light']` (persisted strictly in `localStorage` under `wheel-theme`, initialized before first paint via inline head script):
    - **Obsidian Bay (`dark`, default):** `#050505` canvas, `#0d0d0f` elevated panels, `#f0f0ee` ink, `#e10613` signal crimson blocks, `#ff4752` crimson text on obsidian, `#940b14` 1px L-border stat rules.
    - **Daylight Blueprint (`light`):** `#f4f4f1` technical paper canvas, `#ffffff` elevated surfaces, `#0a0a0c` ink, `#c80512` industrial crimson blocks, `#b80410` crimson text on light.
- Strictly `0px` sharp corners everywhere (buttons, cards, FAQ bars, inputs, image frames). No drop shadows, glass blobs, rounded pills, or multi-hue gradients.
- Signature DriveElectro structural motifs: solid crimson inline highlight blocks (`.highlight-block`), top+right 1px crimson L-rules on KPI stat cards, `[01]`–`[05]` crimson index tags, tiny solid square (`■`) bullets, minimalist outline card paired with crimson-duotone photo cards and `[ ... ]` bottom tags, full-width crimson FAQ accordion bars with `↑`/`↓` arrows and bracketed `[ ... ]` answers, crimson quick-contact messenger strip (`↳`), and monumental full-width footer wordmark.
- Safety Warning band ("Не ремонтируйте рейку сами") remains dark high-contrast obsidian (`--warning-bg`) in both themes for immediate visual urgency.
- Imagery: dual-theme hero steering rack (`hero-rack-dark.webp` / `hero-rack-light.webp`) swapped via CSS (`[data-theme='light']`) with zero hydration flash; all workshop/detail plates graded through `scripts/process-images.py` into unified obsidian-to-crimson WebP plates. Document every image source in `src/content/credits.ts` and `docs/design/image-credits.md`.

**Accessibility.** One `<h1>` per page, semantic landmarks (`header`, `nav`, `main`, `footer`), skip link first in tab order, visible crimson `:focus-visible` outlines, keyboard-accessible mobile drawer (`Escape` closes) and FAQ accordion (`aria-expanded`, `aria-controls`, `role="region"`), WCAG 2.5.3 compliant `ThemeSwitcher` accessible name containing visible state + action, `aria-live="polite"` for booking form feedback, WCAG AA+ contrast in both dark and light themes, and full `prefers-reduced-motion: reduce` support.

**Security and privacy.** Zero cookies, zero analytics trackers, zero on-site customer database. Chosen language lives in the URL path; chosen theme lives solely in `localStorage` (`wheel-theme`). `POST /api/booking` validates input server-side, checks a hidden honeypot field, applies per-IP sliding-window rate limiting, optionally notifies Telegram when `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` are set, and returns a clean messenger/clipboard handoff payload. Never commit `.env*`, `.vercel/`, or secrets.

**Git & submodule workflow.** Commit in **atomic, revertible English blocks** (`chore`, `feat(assets)`, `feat(i18n)`, `feat(design)`, `feat(app)`, `test`, `docs`) where every commit passes `pnpm check` and `pnpm build`. Do not commit `.next`, `node_modules`, `.env*`, `.cache`, or `.vercel`. This repository (`kuzminklk/wheel`) is a submodule of `kuzminklk/artificial-intelligence` at `web/wheel`, which is itself a submodule of `kuzminklk/computer-science`. Always push `main` here first, then bump and push `artificial-intelligence`, and finally bump and push `computer-science`.

**Commit trailers.** Every AI-authored commit ends with two Git trailers after a blank line:

```text
Agent: Antigravity
Model: Gemini Neon (XHigh)
```

Use the actual harness and model for future commits, placing effort/tier and role qualifiers in parentheses. Never add trailers for human authors and never duplicate trailers when amending.

**Deployment (Vercel).** Follow [docs/ops/vercel-deployment.md](docs/ops/vercel-deployment.md): push verified commits on `main` to `https://github.com/kuzminklk/wheel` and deploy project `wheel` in team `kuzminklk-projects`. After `READY`, verify HTTP 200 across `/ru`, `/be`, `/en`, `/ru/credits`, `/ru/privacy`, `/sitemap.xml`, `/robots.txt`, and `POST /api/booking`.

## Documentation map

- `docs/specs` — architecture, section behaviour, booking contract, and acceptance criteria.
- `docs/decisions` — architecture decision records (context, decision, consequences).
- `docs/design` — visual language tokens, DriveElectro adaptation notes, and full image credits.
- `docs/content` — trilingual translation policy, brand naming, and Belarusian automotive glossary.
- `docs/ops` — GitHub and Vercel deployment runbook.
- `docs/qa` — launch and regression verification reports.

Update the relevant spec and add an ADR when changing architecture, visual language, content policy, or deployment infrastructure.
