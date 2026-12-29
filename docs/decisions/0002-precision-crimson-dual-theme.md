# 0002. DriveElectro-inspired "Precision Crimson Chassis" dual-theme system

- **Status:** Accepted
- **Date:** 2026-12-30

## Context

The project draws visual inspiration from Uliana Kushta's dark-only Behance concept **DriveElectro**, while also requiring both dark and light themes, full Cyrillic + Belarusian typography (`ў`, `і`, `ё`), high WCAG AA+ legibility, and zero-flash switching.

## Decision

Implement hand-written CSS custom properties (`src/styles/tokens.css`) with two calibrated modes: **Obsidian Bay** (`data-theme="dark"`, default `#050505` / `#e10613`) and **Daylight Blueprint** (`data-theme="light"`, `#f4f4f1` / `#c80512`). Preserve DriveElectro's razor-sharp `0px` geometry, crimson inline highlight blocks, top+right 1px crimson L-rule KPI cards, crimson FAQ accordion bars, crimson-duotone automotive photography (`scripts/process-images.py`), and monumental wordmark. Pair **Manrope** + **Inter** + **JetBrains Mono** (`latin`, `cyrillic`, `cyrillic-ext`) self-hosted via `next/font/google`.

## Consequences

- Zero runtime styling frameworks (no Tailwind or UI kit) keep the bundle small and token governance explicit.
- Dual hero steering rack renders (`hero-rack-dark.webp` and `hero-rack-light.webp`) switch cleanly via CSS selectors without hydration mismatch.
- Contrast remains AA+ in both themes while retaining the stark industrial character of DriveElectro.
