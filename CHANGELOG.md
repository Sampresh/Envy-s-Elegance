# Changelog

## 0.2.0 · 2026-12-19 (security)

- Upgraded Next.js 14.2.35 → 15.5.31 and React 18 → 19; ESLint 9. `npm audit`: 0 vulnerabilities in both apps.
- Docker: ports bound to localhost, containers run as non-root, single compose file with auto migrate + seed, Adminer.
- Fixed: open redirect after login, missing CSP/HSTS, placeholder JWT secrets accepted in production, control characters
  in lead fields, older reset links staying valid, bcrypt 72-byte truncation. See docs/SECURITY-AUDIT.md.

## 0.1.0 · 2026-12-17

- Initial site: hero poster (ComebackPoster, recoloured to the brand), services, process, tools, promise and contact sections.
- Inner pages: services, studio, contact, privacy, terms, 404 and error pages; robots.txt and sitemap.xml.
- Lead form → Postgres + email notification, with validation, honeypot and rate limiting.
- Admin: JWT sign-in with rotating refresh tokens, progressive lockout, password reset and change; leads list, search, filter, detail, status, notes, delete.
- Docker Compose for local development, GitHub Actions CI.
