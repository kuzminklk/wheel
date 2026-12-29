# Vercel Deployment Runbook

Operational runbook for publishing **руль.бел** (`Wheel`) on Vercel from the standalone GitHub repository. Contains **no secret values**.

- **Repository:** <https://github.com/kuzminklk/wheel> (public, default branch `main`)
- **Clone URLs:** `https://github.com/kuzminklk/wheel.git` (HTTPS) — `git@github.com:kuzminklk/wheel.git` (SSH)
- **Vercel account / team:** `kuzminklk` / `kuzminklk-projects` (`team_eKHdlzyIpIXyna81thEhuUi0`)
- **Root directory:** `./` (the standalone repository is the Next.js app root; never set `web/wheel`)

## Project Settings

| Setting           | Value                                                                |
| ----------------- | -------------------------------------------------------------------- |
| Framework preset  | Next.js (auto-detected)                                              |
| Install command   | `pnpm install` (`packageManager: pnpm@11.2.2`)                       |
| Build command     | `pnpm build`                                                         |
| Output directory  | `.next`                                                              |
| Production branch | `main`                                                               |
| Custom domain     | Ready for `руль.бел` (`xn--k1ajj1b.xn--90ais`) via Project → Domains |

## Optional Environment Variables

The application deploys and operates with **zero required environment variables**. Adding these optional encrypted variables in Vercel → Project → Settings → Environment Variables activates server-side Telegram lead alerts for `POST /api/booking`:

| Variable               | Purpose                                                                         |
| ---------------------- | ------------------------------------------------------------------------------- |
| `TELEGRAM_BOT_TOKEN`   | Bot token for forwarding diagnostic requests to workshop chat                   |
| `TELEGRAM_CHAT_ID`     | Destination Telegram chat ID for incoming diagnostic leads                      |
| `NEXT_PUBLIC_SITE_URL` | Optional explicit canonical URL override (e.g. `https://xn--k1ajj1b.xn--90ais`) |

## Post-Deploy Verification

```bash
BASE="https://wheel-url.vercel.app"
for l in ru be en; do
  curl -sS -o /dev/null -w "/$l -> %{http_code}\n" "$BASE/$l"
  curl -sS -o /dev/null -w "/$l/credits -> %{http_code}\n" "$BASE/$l/credits"
  curl -sS -o /dev/null -w "/$l/privacy -> %{http_code}\n" "$BASE/$l/privacy"
done
curl -sS -o /dev/null -w "/sitemap.xml -> %{http_code}\n" "$BASE/sitemap.xml"
curl -sS -o /dev/null -w "/robots.txt -> %{http_code}\n" "$BASE/robots.txt"
```

## Security Rules

- Never commit `.env*`, `.vercel/`, or deployment credentials.
- Every commit pushed to `main` must pass `pnpm check` and `pnpm build`.
