# Horizon Workspaces deployment patch

This patch is designed to be extracted into the existing `horizon-workspaces` repository root. It intentionally does not include `package.json`, `bun.lock`, `node_modules`, local environment files or the existing site components, so the project's installed dependency versions and Bun lockfile are preserved.

## Included changes

- Configure the confirmed WhatsApp destination `+254 745 303896` in the app and `.env.example`.
- Create/upgrade the `contact_leads` PostgreSQL table.
- Run the DDL in a single transaction through `scripts/migrate.mjs`.
- Add `/api/health`, which reports a healthy status only after the DB and table are available.
- Replace the previous Render config with a Blueprint that provisions a Starter Node web service and a separate Basic 256 MB PostgreSQL database in Frankfurt.
- Keep PostgreSQL external access disabled; the web app uses Render's private same-region connection string.
- Run the database migration before each deployment.
- Add baseline browser security headers and disallow indexing of `/api/`.

## Apply from repository root

~~~bash
unzip -o ~/Downloads/horizon-workspaces-render-patch.zip -d .
git diff --check
git status --short
~~~

Do not overwrite or commit `.env.local`. Confirm it is ignored by Git.

Commit and push:

~~~bash
git add .env.example lib/site-config.ts db/schema.sql scripts/migrate.mjs app/api/health/route.ts render.yaml next.config.ts app/robots.ts
git commit -m "feat: wire Horizon Postgres and Render deployment"
git push origin main
~~~

## Render resources created by the Blueprint

- Web service: `horizon-workspaces`, Starter plan, Frankfurt.
- PostgreSQL: `horizon-workspaces-db`, Basic 256 MB, PostgreSQL 18, Frankfurt.
- Database name: `horizon_workspaces`.
- Database user: `horizon_app`.
- Database external access: disabled; same-region Render services use the private URL.
- The `contact_leads` schema is applied by the web service's pre-deploy command.

Review the estimated monthly price and resource details in Render before applying the Blueprint. Do not paste database URLs or passwords into GitHub, this chat, or frontend environment variables.

## After deployment

1. Wait until the database and web service show Live/Available.
2. Open `https://<your-render-service>.onrender.com/api/health`; expect `{"status":"ok","database":"connected","schema":"ready"}`.
3. Submit a clearly labelled test enquiry from the homepage.
4. Confirm a new row exists in `contact_leads` using Render's database query tool.
5. Click every WhatsApp CTA and verify it opens the supplied number with the prefilled message.
6. Share the `onrender.com` URL with the client for feedback.

The privacy, service-terms and cancellation pages are review drafts. Keep the feedback link limited to reviewers until the business approves these policies and confirms the contact/retention process.
