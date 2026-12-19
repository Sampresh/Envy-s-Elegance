# Deployment

Production: `https://envyselegance.com.np` (Vercel), `https://api.envyselegance.com.np` (Render), Postgres on Neon.

## 1. Database: Neon
1. Create a project in the region nearest Render (e.g. Singapore). Keep the `main` branch for production and add a `development` branch.
2. Copy two connection strings from the production branch:
   - pooled (host contains `-pooler`) → `DATABASE_URL`
   - direct → `DIRECT_URL`
3. Never run `prisma migrate dev` against production.

## 2. API: Render (native Node, not Docker)
- New **Web Service** from the repo, **Root directory** `server`, runtime Node (version from `.node-version`, 20).
- Build: `npm ci && npx prisma generate`
- Start: `node index.js`
- Health check path: `/health`
- Instance: a paid instance (free ones sleep), in the same region as the database.
- Environment (see `.env.example` for meanings):
  `NODE_ENV=production`, `DATABASE_URL`, `DIRECT_URL`, `CLIENT_URL=https://envyselegance.com.np`,
  `SERVER_PUBLIC_URL=https://api.envyselegance.com.np`, `FORCE_HTTPS=true`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`
  (two different random 64+ char values), `JWT_ACCESS_EXPIRY=15m`, `JWT_REFRESH_EXPIRY=7d`, `SMTP_HOST`, `SMTP_PORT`,
  `SMTP_USER`, `SMTP_PASS`, `FROM_EMAIL`, `FROM_NAME`, `LEAD_NOTIFY_EMAIL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME`.
  The server refuses to start in production if any are missing, if the two JWT secrets are equal, or if either
  looks like a placeholder (contains "dev-only", "replace-with", "change-me") or is shorter than 32 characters.
- First deploy, then in the Render **Shell**, run once:
  ```bash
  npx prisma migrate deploy
  node prisma/seed.js      # refuses weak/placeholder ADMIN_PASSWORD in production
  ```
  Afterwards remove `ADMIN_PASSWORD` from Render's environment if you like; the seed never overwrites an existing admin.
- Every later schema change: merge, deploy, then `npx prisma migrate deploy` in the Shell.

Gmail SMTP: use an App Password (Google account → Security → 2-Step Verification → App passwords), host `smtp.gmail.com`, port 587.

## 3. Client: Vercel
- Import the repo, **Root directory** `client`, framework Next.js.
- Environment, client variables only:
  `NEXT_PUBLIC_API_URL=https://api.envyselegance.com.np/api/v1`, `NEXT_PUBLIC_SITE_URL=https://envyselegance.com.np`.

## 4. DNS
- Apex `envyselegance.com.np` → A record to Vercel (`76.76.21.21`, or whatever Vercel shows).
- `www` → add in Vercel as a domain and set a **308 redirect to the apex**.
- `api` → CNAME to the Render service host (`<service>.onrender.com`), then add the custom domain in Render.
- `CLIENT_URL` must exactly equal the browser origin: `https://envyselegance.com.np` (apex, no www, no trailing slash).
  The refresh cookie is `SameSite=Lax`, which works because the site and API share the registrable domain.

## 5. After going live
- Visit `/health` on the API, submit the contact form, check the notification email arrives, sign in at `/login`.
- Submit the sitemap (`https://envyselegance.com.np/sitemap.xml`) in Google Search Console.

No payment webhooks are registered: the project takes no payments.
