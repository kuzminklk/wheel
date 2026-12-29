# 0003. Stateless `POST /api/booking` with instant messenger handoff

- **Status:** Accepted
- **Date:** 2026-12-30

## Context

Drivers experiencing steering knocks or leaks want the fastest possible path to book free diagnostics in Hrodna. At launch, the workshop does not maintain an external CRM database, and server environment variables for automated Telegram bot alerts may be configured later.

## Decision

Provide a stateless `POST /api/booking` route that validates name, phone, and optional vehicle notes using pure helpers in `src/lib/booking.ts`, silently absorbs honeypot submissions, applies per-IP rate limiting, forwards alerts to Telegram when `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` are present, and always returns a pre-formatted localized summary plus direct Telegram (`https://t.me/+375336694339`), Viber (`viber://chat?number=%2B375336694339`), and clipboard copy actions.

## Consequences

- The site deploys and works end-to-end with zero required environment variables or databases.
- No customer PII is persisted on the website server.
- Adding `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` in Vercel upgrades submissions seamlessly to instant server-side Telegram alerts without code changes.
