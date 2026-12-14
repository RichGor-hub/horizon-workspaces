# Horizon Workspaces — Waitlist + Kenyan Hero Update

This is an overlay patch for the existing `RichGor-hub/horizon-workspaces` repository. It updates the homepage to a waitlist-first launch experience and applies the new Kenyan-led hero headline:

**Hustle Yako Haina Boundaries. Upgrade Your Workspace.**

## What changes

- Oversized, high-contrast hero typography, with `BOUNDARIES.` highlighted in gold.
- Hero, header, pricing, FAQ and final-section calls to action point to the waitlist.
- New waitlist form for email, phone, country and city/county/town. Name and intended use are optional.
- Location is typed by the visitor. The site does not request browser GPS permission or store precise coordinates.
- New `POST /api/waitlist` endpoint with validation, consent checks, a honeypot and case-insensitive duplicate-email protection.
- New `waitlist_signups` table and indexes.
- Health check verifies both the waitlist table and the existing contact-leads table.
- SEO, privacy wording, FAQs, cancellation wording and analytics consent copy aligned to the waitlist flow.
- WhatsApp CTAs and unused contact-form UI components are removed.

The existing `contact_leads` table, its rows and the `POST /api/contact` endpoint are retained. The patch does not change `package.json`, dependency versions, or your Bun lockfile.

## Apply to your current checkout

Start from the latest `main` branch and create a feature branch. Keep any unrelated local work safe before applying the overlay.

```bash
git checkout main
git pull --ff-only origin main
git switch -c feat/kenyan-waitlist-hero

# Extract this archive into the repository root, preserving its folder structure.
# Then remove the two obsolete UI components listed in DELETIONS.txt:
rm components/whatsapp-cta.tsx components/contact-form.tsx

git status --short
```

Do not replace `package.json`, `bun.lock`, `bun.lockb`, or any other dependency lockfile from your working checkout. This patch does not require new packages.

## Validate locally

```bash
bun install
bun run typecheck
bun run lint
bun run build
```

To apply the idempotent database migration to your dedicated Horizon PostgreSQL database, configure `DATABASE_URL` in your local environment and run:

```bash
bun run db:migrate
```

Do not point this at the PigaGoodLook database or any unrelated production database. Render's Blueprint pre-deploy command runs `node scripts/migrate.mjs` against the Horizon database automatically.

## Verify the waitlist

Submit a test registration using the site, then inspect the database:

```sql
SELECT id, email, phone, country, location, intended_use, status, created_at
FROM waitlist_signups
ORDER BY created_at DESC
LIMIT 20;
```

Submit the same email again with different letter casing; the API should return the already-registered message rather than creating another row. Also check `/api/health` returns `status: ok`, `database: connected` and `schema: ready`.

## Push and deploy

After the local checks pass:

```bash
git add .
git commit -m "feat: launch Horizon waitlist experience"
git push -u origin feat/kenyan-waitlist-hero
```

Review and merge the pull request, then confirm the Render deployment and run the production waitlist test. The GitHub connector did not allow direct writes during preparation, so this patch has not been committed or deployed on your behalf.

## Before inviting the public

The privacy notice and subscription/cancellation policies remain starter disclosures and need business/legal review. Add a documented data-retention period, controller/business details, a monitored support contact and access controls for people who can view waitlist records. The app does not yet contain an authenticated admin dashboard. Consider adding server-side rate limiting or an anti-bot challenge before large-scale promotion.
