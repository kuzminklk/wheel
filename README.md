## About

### Description

**«руль.бел»** (`Wheel`) is the trilingual website of a specialised steering rack repair and restoration service in Hrodna, Belarus (`53.6694°N 23.8131°E`). The workshop focuses exclusively on steering racks with 15 years of hands-on experience: repair up to 60% cheaper than buying a new rack, old rack trade-in exchange, a 6-month warranty, OEM-grade components, and free five-step diagnostics on a hydraulic test bench. Contact: `+375 33 669-43-39` (phone, Viber, Telegram).

Built with Next.js 16 (App Router) and `next-intl` 4, the site statically pre-renders in Russian (`ru`, default), Belarusian (`be`), and English (`en`), with a DriveElectro-inspired **Precision Crimson Chassis** visual system supporting both **Obsidian Bay** (dark, default) and **Daylight Blueprint** (light) themes, a stateless booking API (`POST /api/booking`) with instant messenger handoff, and full attribution on `/credits`.

### Technologies

Development: Visual Studio Code, Artificial intelligence assistance  
Framework: Next.js 16 (App Router), React 19, TypeScript (strict)  
Internationalisation: `next-intl` 4 — Russian (`ru`), Belarusian (`be`), English (`en`)  
Styling: hand-written CSS Modules, CSS custom properties (`data-theme="dark|light"`), zero UI kits, no Tailwind  
Typography: Manrope, Inter, JetBrains Mono (Latin + Cyrillic + `cyrillic-ext` for Belarusian `ў`/`і`, self-hosted via `next/font`)  
Media: `next/image`, reproducible Python 3 + Pillow asset pipeline (`scripts/process-images.py`, `scripts/generate-brand-assets.py`, `scripts/generate-og.py`)  
Formatting & checks: Prettier, ESLint, TypeScript, Vitest, custom i18n parity checker (`scripts/check-i18n.mjs`)  
Deployment: Vercel (statically pre-rendered locale routes + stateless `POST /api/booking`)  
Version control: Git, GitHub

### Live

- Russian — <https://wheel-five-smoky.vercel.app/ru>
- Belarusian — <https://wheel-five-smoky.vercel.app/be>
- English — <https://wheel-five-smoky.vercel.app/en>

### Documentation

- [AGENTS.md](AGENTS.md) — project guide for AI agents
- [docs/specs](docs/specs) — architecture, booking flow, and acceptance criteria
- [docs/decisions](docs/decisions) — architecture decision records (ADRs)
- [docs/design](docs/design) — Precision Crimson Chassis visual language and image credits
- [docs/content](docs/content) — translation policy and Belarusian automotive glossary
- [docs/ops](docs/ops) — Vercel deployment runbook
- [docs/qa](docs/qa) — verification checklists and launch reports

### Agent and model

- Agent: Antigravity
- Model: Gemini Neon (XHigh)

Every AI-authored commit in this repository records the same harness and model as `Agent:` and `Model:` git trailers. Agent attribution is kept strictly out of user-facing website copy and application code.

## State

### Path

1. Audited the partner reference service (`рейки.бел`) for verified steering rack service facts, diagnostic stages, safety warnings, and FAQ, replacing all contact channels with `+375 33 669-43-39` and Hrodna branding (`руль.бел` / `Wheel`).
2. Studied the [DriveElectro](https://www.behance.net/gallery/228702497/DriveElectro-website-car-repairing-service) visual direction (obsidian black canvas, signal crimson highlight blocks, sharp `0px` geometry, bracketed `[01]`–`[05]` technical indices, L-rule KPI grid, crimson FAQ bars, and monumental wordmark) and designed a paired **Daylight Blueprint** light theme.
3. Built the reproducible Python/Pillow imagery pipeline transforming curated automotive photography and the partner steering rack / hydraulic bench visuals into dual-theme hero plates, crimson-duotone WebP plates, geometric brand icons, and per-locale Open Graph cards.
4. Scaffolded Next.js 16 + `next-intl` 4 + strict TypeScript + CSS Modules with zero-flash theme persistence (`wheel-theme`), accessible header/drawer, mobile quick-contact bar, and monumental footer with Digital Belarus studio attribution.
5. Implemented all homepage sections, stateless `POST /api/booking` (validation, honeypot, rate limiting, optional Telegram forwarding + instant Telegram/Viber/clipboard handoff), `/credits`, `/privacy`, localized 404, `AutoRepair` + `Service` + `FAQPage` JSON-LD, sitemap, robots, and web manifest.
6. Added Vitest suites, i18n parity checks (including partner-phone leak guard), ADRs, design/content/ops docs, published `kuzminklk/wheel` as a submodule of `kuzminklk/artificial-intelligence`, and deployed production to Vercel.

### Pages

| Route               | Contents                                                                                                                                                 |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/{locale}`         | Full service landing: Hero → About & KPIs → 5 Symptoms → 6 Terms/Benefits → 5-Step Diagnostics → Safety Warning → 6 FAQ → Messenger Strip & Booking Form |
| `/{locale}/credits` | Visual inspiration, typography licenses, and complete photography provenance table                                                                       |
| `/{locale}/privacy` | Minimalist privacy policy (no cookies/analytics, `wheel-theme` in `localStorage`, callback-only booking data)                                            |
| `/api/booking`      | Stateless `POST` validation, honeypot & rate limit, optional Telegram Bot delivery, instant handoff payload                                              |

### To-dos

- Connect the custom Cyrillic domain `руль.бел` (`xn--k1ajj1b.xn--90ais`) in Vercel → Project → Domains once DNS records are ready
- Configure optional `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` on Vercel to receive automated lead alerts in Telegram alongside instant messenger handoff
- Add verified workshop street address, opening hours, and legal details (УНП) once confirmed by the business owner — never invent them

## Usage

### Requirements

Node.js 24+, pnpm 11+, Python 3 with Pillow (only when regenerating visual assets).

### Install

```bash
pnpm install
```

### Run

```bash
pnpm dev          # http://localhost:3000 → redirects to /ru
```

### Build

```bash
pnpm build        # production build, all three locales statically pre-rendered
pnpm start        # serve production build locally
```

### Check

```bash
pnpm check        # typecheck + lint + check:i18n + vitest unit tests
pnpm format       # apply Prettier formatting
```

### Regenerate assets

```bash
python3 scripts/process-images.py         # hero dark/light rack + crimson-duotone WebP plates
python3 scripts/generate-brand-assets.py  # favicon.svg, favicon.ico, icon.png, apple-icon.png
python3 scripts/generate-og.py            # per-locale 1200x630 Open Graph PNG cards
```

### Clone

```bash
git clone https://github.com/kuzminklk/wheel.git
```

## Structure

```text
messages/            ru.json (source), be.json, en.json — every user-facing string
public/
  images/            dual-theme hero steering rack + crimson-duotone WebP plates
  og/                per-locale Open Graph PNG cards (ru, be, en)
  favicon.*          geometric steering-wheel mark (SVG, ICO, PNG, Apple touch icon)
scripts/             i18n parity checker + Pillow image/icon/OG pipelines + source photos
src/app/[locale]/    locale layout, Home, /credits, /privacy, and localized 404
src/app/api/booking/ stateless POST endpoint for free diagnostics requests
src/components/
  brand/             geometric WheelMark SVG emblem
  layout/            Header, LocaleSwitcher, ThemeSwitcher, Footer, Callbar
  sections/          Hero, AboutStats, Symptoms, BenefitsGrid, Diagnostics, SafetyWarning, Faq, BookingSection
src/content/         structured image credits registry
src/i18n/            routing, request config, typed navigation helpers
src/lib/             site constants, SEO helpers, booking validation & summary formatter
src/styles/          design tokens (dark & light), base layer, shared primitives
tests/               Vitest unit tests for booking logic and SEO/site contracts
docs/                specs, decisions, design, content, ops, qa
```

## Content & language policy

User-facing copy is Russian (`ru`, default), Belarusian (`be`), and English (`en`); code, comments, commit messages, `README.md`, `AGENTS.md`, and `docs/` are English. `messages/ru.json` is the source catalogue; `be.json` (literary Belarusian with proper `ў`, `і`, `ё`) and `en.json` mirror its exact schema and array lengths. See [docs/content/translation-notes.md](docs/content/translation-notes.md).

## Credits

Visual direction adapted from the [DriveElectro car repairing service website concept](https://www.behance.net/gallery/228702497/DriveElectro-website-car-repairing-service) by Uliana Kushta on Behance. Service structure and workshop bench imagery reference partner service [рейки.бел](https://xn--e1agce1a.xn--90ais/). Automotive detail photography sourced under the Unsplash License (Christian Wiediger, serjan midili, Frank Albrecht, Chris Liverani, Tim Meyer) — full links and attribution live in [docs/design/image-credits.md](docs/design/image-credits.md) and on `/credits`. Typefaces: Manrope, Inter, and JetBrains Mono (SIL OFL). Engineered by [Digital Belarus](https://digital-belarus.vercel.app/en) ([Daniel Kuzmin](https://kuzminklk.vercel.app/about)).

## License

MIT — see [LICENSE](LICENSE).
