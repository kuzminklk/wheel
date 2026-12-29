# Visual Language — Precision Crimson Chassis

Visual direction for **руль.бел** (`Wheel`), adapted from Uliana Kushta's [DriveElectro](https://www.behance.net/gallery/228702497/DriveElectro-website-car-repairing-service) automotive concept for a dual-theme steering rack repair workshop in Hrodna.

## Themes

### Obsidian Bay (`data-theme="dark"`, default)

| Token           | Value     | Usage                                                      |
| --------------- | --------- | ---------------------------------------------------------- |
| `--bg`          | `#050505` | Primary pitch-black canvas                                 |
| `--bg-elevated` | `#0d0d0f` | Booking card, mobile callbar, outline bento card           |
| `--bg-invert`   | `#f2f2f0` | High-contrast sharp rectangular primary CTA buttons        |
| `--fg`          | `#f0f0ee` | Primary headings, wordmark, numerals                       |
| `--fg-dim`      | `#b6b6bc` | Body copy and bullet lists                                 |
| `--muted`       | `#8a8a92` | Telemetry coordinates, optional hints, footer links        |
| `--accent`      | `#e10613` | Inline highlight blocks, `[01]` badges, FAQ bars, channels |
| `--accent-text` | `#ff4752` | Crimson text links and labels on dark canvas (AA+)         |
| `--accent-line` | `#940b14` | 1px top+right L-border KPI stat framing                    |
| `--border`      | `#26262a` | Structural 1px hairlines                                   |

### Daylight Blueprint (`data-theme="light"`)

| Token           | Value     | Usage                                                   |
| --------------- | --------- | ------------------------------------------------------- |
| `--bg`          | `#f4f4f1` | Architectural daylight workshop paper                   |
| `--bg-elevated` | `#ffffff` | Form surface, outline bento card, mobile callbar        |
| `--bg-invert`   | `#0a0a0c` | Sharp obsidian primary CTA buttons                      |
| `--fg`          | `#0a0a0c` | Deep ink headings and numerals                          |
| `--fg-dim`      | `#36363c` | High-legibility body paragraphs                         |
| `--muted`       | `#585862` | Secondary labels and telemetry                          |
| `--accent`      | `#c80512` | Crimson highlight blocks, FAQ bars, messenger bar (AA+) |
| `--accent-text` | `#b80410` | Crimson accents on light surfaces (≥ 6.2:1 contrast)    |
| `--warning-bg`  | `#0b0b0d` | Safety warning band deliberately stays dark for urgency |

## Typography

Self-hosted via `next/font/google` with `latin`, `cyrillic`, and `cyrillic-ext` subsets:

- **Manrope** (`300`–`700`): geometric display wordmarks (`РУЛЬ.БЕЛ` / `WHEEL`), hero `<h1>`, uppercase section titles, and tabular KPI numerals.
- **Inter** (`400`–`600`): body copy, symptom lists, form fields, and UI controls (matching DriveElectro's body font).
- **JetBrains Mono** (`400`–`600`): technical brackets `[01]`–`[05]`, `[ 0 BYN ]`, coordinates `53.6694°N 23.8131°E`, and phone numbers.

## Geometry & Imagery

- Strictly `0px` corners throughout — zero rounded pills, zero drop shadows.
- `scripts/process-images.py` grades source photography into:
    - Dual-theme metallic hero steering rack plates (`hero-rack-dark.webp`, `hero-rack-light.webp`).
    - Cohesive obsidian-to-crimson duotone WebP plates (`plate-*.webp`) with subtle edge vignettes so plates sit seamlessly inside sharp hairline frames.
