# Envy's Elegance: working notes

Follows the standard full-stack scaffold (Next.js client + Express/Prisma API), except the client is on **Next 15.5 / React 19**:
Next 14 is end-of-life with unpatched critical advisories, and the upgrade was approved on 2026-12-19. Keep `next` pinned exactly. Scope is deliberately small:
marketing site + lead form + admin. No payments, uploads, cron, Redis or public sign-up. Don't add them unasked.

## Commands
- Docker Desktop: `docker compose up --build -d` starts postgres, server, client and adminer; migrations and seed run on server start.
- Client: `cd client && npm run dev` (port 3000) · `npm run build` · `npm run lint`
- Server: `cd server && npm run dev` (port 5001) · `npm run check` (node --check all files) · `npx prisma validate`
- DB: `npx prisma migrate dev --name <change>` (dev only) · `npm run db:seed` · `npm run db:studio`
- After any change: run `npm run build` in client and `npm run check` in server.

## Rules and gotchas
- Layering: route → middleware → validator → controller → Prisma. Validated input is on `req.valid.{body,query,params}`.
- Client components call `services/index.js`, never axios directly. Server data in TanStack Query; only auth in Zustand.
- Lead service/budget/status lists exist twice: `server/src/validators/lead.validators.js` and `client/src/lib/site.js`. Change both.
- The folder name contains an apostrophe, which breaks Next's metadata loader (14 and 15). So the favicon is `public/icon.svg`, declared in
  `layout.js` metadata (never `app/icon.*`), and That's why robots and sitemap are route
  handlers (`app/robots.txt/route.js`, `app/sitemap.xml/route.js`), not `robots.js`/`sitemap.js`.
- `npm audit` must stay at 0. `overrides` pin postcss (client) and effect/deepmerge-ts (server); recheck them when upgrading next/prisma.
- The site sends a CSP from `next.config.mjs`; a new external origin (fonts, analytics, images) must be added there.
- Never name an export `process` (it shadowed the global in `lib/site.js` once and broke the build).
- Inputs used with react-hook-form's `register()` inside custom components need `forwardRef`.
- `components/ui/comeback-poster.tsx` is the hero. It injects its CSS with `dangerouslySetInnerHTML` (React escapes `>` in
  `<style>` text during SSR, which broke hydration). Its title size is capped by word length so it fits phones.
- Logo is a placeholder wordmark in `components/common/Logo.jsx`.
