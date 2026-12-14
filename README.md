# Horizon Workspaces

Premium, mobile-first website for Horizon Workspaces — a Kenyan service providing remote access to a computer hosted in the United Kingdom.

## Stack

- Next.js 16 App Router, React and TypeScript
- Custom responsive navy-and-gold visual system
- PostgreSQL for persistent website enquiries
- Render Blueprint for the web service and database

## Local development

Requirements: Node.js 22+ or Bun.

```bash
bun install
cp .env.example .env.local
bun run dev
```

Open http://localhost:3000. The homepage now uses an early-access waitlist form. Waitlist submissions are saved to PostgreSQL.

## Database schema

The application uses a **dedicated Horizon Workspaces PostgreSQL database**. Do not connect it to PigaGoodLook or another production system.

The `waitlist_signups` table stores email, phone, country, city/county/town, optional name and intended use, consent, status and timestamps. The legacy `contact_leads` table remains in place for previously collected enquiries; its records are preserved. The web app uses parameterised SQL and does not expose database credentials to the browser.

Run the migration locally against a dedicated database with: `bun run db:migrate` (or `npm run db:migrate`). The script reads `db/schema.sql` and is safe to rerun because the schema uses `CREATE TABLE IF NOT EXISTS`.

## Render deployment

The root `render.yaml` defines:

- Web service `horizon-workspaces` in Frankfurt on the Starter plan.
- Managed PostgreSQL `horizon-workspaces-db` in Frankfurt, Basic 256 MB, database `horizon_workspaces`, user `horizon_app`, with external database access disabled (same-region Render services connect privately).
- A private internal `DATABASE_URL` reference from the Render database to the web service.
- A pre-deploy migration (`node scripts/migrate.mjs`) before the app starts.
- `/api/health` as the service health-check endpoint.

To deploy, push the project to GitHub, open the Render Dashboard, choose **New → Blueprint**, select this repository and review the resources and prices before applying. Render will provision the database and service from `render.yaml`. The database migration is run as part of deployment.

The canonical site URL is taken from Render's assigned external URL. Add `NEXT_PUBLIC_CONTACT_EMAIL` later in the service environment after the business approves the public contact address.

## Environment variables

- `NEXT_PUBLIC_CONTACT_EMAIL`: approved public contact email.
- `NEXT_PUBLIC_SITE_URL`: site origin; supplied from Render service URL in the Blueprint.
- `NEXT_PUBLIC_GA_MEASUREMENT_ID`: optional; analytics remains disabled until configured.
- `DATABASE_URL`: private database connection string injected by Render. Never prefix it with `NEXT_PUBLIC_`.
- `PGSSLMODE`: set to `require` only when using an external database connection that requires TLS. Render internal connections in the same region can use the private URL.

## Lead capture

The waitlist requires email, phone, country, city/county/town and explicit consent. Name and intended use are optional. It validates inputs, uses a honeypot field, prevents duplicate email registrations and writes to the `waitlist_signups` PostgreSQL table. Location is entered manually; the site does not request GPS permission or collect precise coordinates. Existing `contact_leads` records are preserved.

The app does not yet include an authenticated admin dashboard for viewing leads. For the first review phase, authorised staff can inspect submissions through Render's database tools. An authenticated lead-management screen should be built before giving multiple staff access to enquiries.

## Conversion tracking

When a GA4 measurement ID is configured, the website can track `waitlist_signup`, `waitlist_cta_click` and `pricing_section_view`. Analytics are not sent unless configured.

## Client review checklist

1. Confirm brand identity, copy and KES 2,500 monthly price.
2. Confirm actual supported devices, host specifications, software, usage limits and support hours.
3. Submit a test waitlist registration and verify the record in `waitlist_signups`.
4. Submit the same email again and confirm the friendly already-registered message appears.
5. Test on mobile, tablet and desktop.
6. Approve the legal notice, retention terms and cancellation/refund terms before accepting real subscriptions.

## Marketing accuracy

The website describes remote access to a computer hosted in the UK. It does not promise employment, UK residence, immigration status, work authorisation, guaranteed website access or exemption from employer/platform policies.


## Waitlist launch flow

- Public form: `components/waitlist-form.tsx`
- API: `POST /api/waitlist`
- Database table: `waitlist_signups` (case-insensitive unique email index)
- Migration: `db/schema.sql`, run by `scripts/migrate.mjs` during Render pre-deploy
- Health check: `/api/health` verifies both `contact_leads` and `waitlist_signups` tables
- Existing `contact_leads` data is not deleted or overwritten.

## Waitlist counter

The public waitlist endpoint (`GET /api/waitlist`) returns aggregate counts only; it never exposes registrant details. The form refreshes this count on page load and updates it immediately after a successful registration. Duplicate email submissions do not increase the count.

By default, the site shows how many people have joined. To show a genuine remaining-spots countdown, set `WAITLIST_CAPACITY` on the Render web service to the confirmed positive whole-number capacity for the initial early-access allocation. The displayed number is calculated from the database as `max(0, capacity - active signups)` and cannot become negative. When the initial allocation is full, people can still join the waitlist for future availability. Do not set this variable until the business has chosen and approved a real capacity; no artificial default capacity is assumed.
