# Security audit · 2026-12-19

Scope: client (Next.js), server (Express/Prisma), database, Docker setup, dependencies, secrets.
Method: `npm audit` on both apps, a line-by-line review against the scaffold's security rules, an automated
API suite (48 checks) and browser tests on mobile and desktop, run against the Docker stack.

## Dependencies

| Finding | Severity | Action |
| --- | --- | --- |
| Next.js 14.2.35 (end of life, no 14.x patch): ~30 advisories incl. 3 critical RCE, SSRF, DoS, cache poisoning | critical | **Upgraded to Next 15.5.31** (patched maintenance line), React 19 |
| PostCSS bundled inside Next (8.4.31): file read / path traversal via sourceMappingURL | high | Forced to 8.5.35 with an npm `overrides` entry |
| `deepmerge-ts`, `effect` inside the Prisma CLI (`@prisma/config`): stack exhaustion, ReDoS | high (CLI only, not exploitable at runtime) | Forced to patched versions with `overrides`; Prisma validate/generate/migrate re-verified |
| ESLint 8 (end of life) → glob / minimatch advisories | moderate, dev only | Upgraded to ESLint 9 with flat config |

Result: `npm audit` reports **0 vulnerabilities** in both `client/` and `server/`.

## Code and configuration

| # | Finding | Severity | Fix |
| --- | --- | --- | --- |
| 1 | Docker published Postgres (`envy`/`envy`), API, site and Adminer on `0.0.0.0`: reachable from anyone on the same Wi-Fi | high | All ports bound to `127.0.0.1`; verified refused from the LAN address |
| 2 | Production would start with the dev or placeholder JWT secrets | high | `env.js` refuses placeholder-looking or short secrets in production |
| 3 | Open redirect after login via `?next=/\evil.com` | medium | `safeNext` refuses backslashes and control characters and resolves the path against a fixed origin |
| 4 | No Content-Security-Policy or HSTS on the site | medium | CSP (no external origins, `frame-ancestors 'none'`, `object-src 'none'`, API-only `connect-src`) + HSTS in production |
| 5 | Containers ran as root | medium | Images run as the unprivileged `node` user |
| 6 | Control characters (CR/LF) allowed in single-line lead fields that reach email headers and logs | medium | Rejected by the validator |
| 7 | Older password-reset links stayed valid after a successful reset | low | A reset retires every outstanding link for that user |
| 8 | bcrypt silently ignores bytes past 72, while the form allowed 128 | low | New passwords capped at 72 bytes, client and server |

## Verified as already sound

JWT HS256 pinned, 15-minute access token kept in memory only. Refresh token in an httpOnly, SameSite=Lax, path-scoped
cookie, stored hashed, rotated on every use, reuse revokes the whole family. `verifyToken` re-reads the user from the DB.
Admin routes are guarded with `router.use(verifyToken, requireAdmin)`. bcrypt cost 12; progressive lockout; identical
replies for wrong password and unknown email; no enumeration on forgot-password. Zod on every input, 100 KB body cap,
Prisma parameterised queries (no raw SQL). Rate limits: API 300/15 min, auth 20/15 min, leads 5/hour + honeypot.
Helmet headers and exact-origin CORS on the API. Generic 500s in production. HTML emails escape every user value.
React escapes all rendered lead data. JSON-LD is `<`-escaped. No secrets tracked by git; `.env` files ignored.

## Accepted risks

- **Lockout can be triggered by others.** Anyone who knows the admin email can lock the account by failing sign-in 5 times (rate-limited per IP). A password reset clears the lock.
- **Locked accounts are visible.** A locked account answers 429 rather than 401, which shows the account exists. The admin email is public anyway.
- **Rate limits are per process.** They live in memory, which is fine for the single Render instance. Switch to a Redis store if the API is ever scaled out.
- **CSP allows inline scripts.** `script-src 'unsafe-inline'` remains because statically prerendered Next pages need inline bootstrap scripts. Nonces would force every page to render on demand.
- **The Docker stack is for development only.** It uses dev secrets and dev servers. Production runs on Vercel and Render (see DEPLOYMENT.md).
