# Site Architecture & Feature Specification

## Scope

`руль.бел` (`Wheel`) is a focused, high-conversion trilingual website for a specialised steering rack repair service in Hrodna, Belarus (`+375 33 669-43-39`).

## Routes

| Route               | Rendering | Purpose                                                                |
| ------------------- | --------- | ---------------------------------------------------------------------- |
| `/`                 | Proxy     | Redirects to `/ru` (or negotiated supported locale `ru`, `be`, `en`)   |
| `/{locale}`         | Static    | Complete service landing page (8 sections)                             |
| `/{locale}/credits` | Static    | Visual direction, typography licences, and full photo provenance table |
| `/{locale}/privacy` | Static    | Transparent privacy notice (no cookies/analytics, callback-only data)  |
| `/api/booking`      | Dynamic   | Stateless `POST` validation, optional Telegram delivery, handoff links |
| `/sitemap.xml`      | Static    | Multilingual sitemap with `hreflang` alternates                        |
| `/robots.txt`       | Static    | Open indexing + sitemap pointer                                        |

## Homepage Section Order & Acceptance Criteria

1. **Hero:** Location telemetry (`Гродно · Беларусь`, `53.6694°N 23.8131°E`), monumental wordmark, right-indented `<h1>` with crimson bracketed highlight block, concise value proposition, dual actions (`Book free diagnostics` + `+375 33 669-43-39`), dual-theme steering rack centerpiece, and technical dimension rule.
2. **About & KPIs (`#about`):** Single-sentence specialisation statement with crimson highlight, followed by 4 L-bordered stat blocks (`15+`, `6 мес`, `до 60%`, `0 BYN`).
3. **Warning Signs (`#symptoms`):** Five numbered rows (`[01]`–`[05]`) detailing heavy steering, knocking/grinding, vibration, steering play, and hydraulic leaks, each paired with a crimson-duotone automotive plate.
4. **Terms & Benefits (`#benefits`):** Two explanatory pricing/diagnostics notes above a 6-card architectural grid (card 1 outline-only `0 BYN`; cards 2–6 crimson-duotone plate cards with `[ ... ]` bottom tags).
5. **Free Diagnostics (`#diagnostics`):** Sticky hydraulic test bench photo paired with five ordered checkpoints (`[01]` Visual inspection → `[05]` Manometer pressure test).
6. **Safety Warning:** High-contrast dark band warning against DIY steering rack repair.
7. **FAQ (`#faq`):** Six verified questions rendered as full-width crimson accordion bars with `↑`/`↓` indicators and bracketed `[ ... ]` answers.
8. **Messengers & Booking (`#booking`):** Crimson quick-channel bar (`↳ call · viber · telegram`), direct phone copy block, and accessible booking form wired to `POST /api/booking`.

## Accessibility & Verification Bar

- Exactly one `<h1>` per page; logical heading hierarchy (`h1 → h2 → h3`).
- Skip link first in focus order; keyboard-operable header drawer and FAQ accordion.
- WCAG AA+ contrast in both `dark` and `light` themes.
- `prefers-reduced-motion: reduce` respected globally.
- `pnpm check` and `pnpm build` pass cleanly with zero warnings or errors.
