# Envy's Elegance

Company website for **Envy's Elegance**, a Kathmandu design, app and web development and digital marketing studio.
Public marketing site with a lead (enquiry) form, plus a small admin for managing leads.

| Part | Stack | Production host |
| --- | --- | --- |
| `client/` | Next.js 15.5 (App Router, React 19, JS + one TS UI component), Tailwind, TanStack Query, Zustand, axios, react-hook-form, zod | Vercel → `envyselegance.com.np` |
| `server/` | Node 20 + Express (ESM), Prisma, zod, JWT, bcryptjs, helmet, rate limiting, nodemailer, winston | Render → `api.envyselegance.com.np` |
| Database | PostgreSQL | Neon |

## Run locally

**Option A, Docker Desktop (recommended on the Mac).** No `.env` is needed; dev defaults are built in.

```bash
docker compose up --build -d     # first time, or after a package.json change
```

Then manage it from the **envys-elegance** group in Docker Desktop (start, stop, logs, terminal):

| Container | Open |
| --- | --- |
| `envy-client` | http://localhost:3000 (sign in at `/login`: `admin@envyselegance.com.np` / `dev-Password-123`) |
| `envy-server` | http://localhost:5001/health |
| `envy-postgres` | `localhost:5432`, user/pass/db `envy` / `envy` / `envys_elegance` |
| `envy-adminer` | http://localhost:8080, a database browser (server `postgres`) |

Ports are bound to `127.0.0.1` (this Mac only) and the app containers run as a non-root user.
Migrations and the admin seed run automatically when the server container starts. Code edits on the Mac reload live.
After adding a dependency, refresh the container's packages:

```bash
docker compose down
docker volume rm envys-elegance_server_node_modules envys-elegance_client_node_modules
docker compose up --build -d
```

To start with an empty database, also remove `envys-elegance_pgdata`.

**Option B, native** (needs a Postgres you can reach):

```bash
# server
cd server
cp ../.env.example .env     # set DATABASE_URL / DIRECT_URL / JWT secrets
npm install
npx prisma migrate dev      # applies migrations
npm run db:seed             # admin user
npm run dev                 # http://localhost:5001/health

# client (second terminal)
cd client
cp .env.example .env.local
npm install
npm run dev                 # http://localhost:3000
```

Without SMTP settings in development, emails (lead notifications, password resets) are printed to the server log instead of sent.

## Pages

- `/` hero poster + services, process, tools, promise, contact form
- `/services`, `/about`, `/contact`, `/privacy`, `/terms`
- `/login`, `/forgot-password`, `/reset-password` (admin only; there is no public sign-up)
- `/admin` leads dashboard, `/admin/leads/[id]`, `/admin/account`

## API (`/api/v1`)

| Method | Path | Auth |
| --- | --- | --- |
| POST | `/leads` | public, 5/hour/IP, honeypot |
| POST | `/auth/login` `/auth/refresh` `/auth/logout` `/auth/forgot-password` `/auth/reset-password` | public (rate-limited) |
| GET | `/auth/me` · POST `/auth/change-password` | access token |
| GET | `/admin/stats`, `/admin/leads?status&q&page&limit`, `/admin/leads/:id` | admin |
| PATCH / DELETE | `/admin/leads/:id` | admin |

## Brand

Black `#0b0b0b`, red `#d4141c`, paper `#f4f2ee`, white. Type: Bodoni Moda (display), Pinyon Script (swash initials),
Syncopate (labels), Inter (body). Colours live as CSS variables in `client/src/styles/globals.css` and are mirrored in
`tailwind.config.js`. Brand copy lives in `client/src/lib/site.js`.

**Logo:** the header and footer use a text wordmark in `client/src/components/common/Logo.jsx`. Put the logo file in
`client/public/images/` and swap it in there, in one place. Replace `client/public/icon.svg` for the favicon.

See `docs/DEPLOYMENT.md` for production and `docs/SECURITY-AUDIT.md` for the latest security review.
