# Horizon Workspaces

Premium, mobile-first website for Horizon Workspaces — a Kenyan service providing remote access to a computer hosted in the United Kingdom.

## Stack

- Next.js 16 App Router
- React 19 and TypeScript
- Tailwind CSS 4 foundation with a responsive custom visual system
- PostgreSQL for persistent contact enquiries
- Render-ready Node web service

## Local development

Requirements: Node.js 20.9+ (Node 22 is configured for Render) or a compatible Bun installation.

~~~bash
bun install
bun run dev
~~~

Open http://localhost:3000.

You can also use npm:

~~~bash
npm install
npm run dev
~~~

## Environment configuration

Copy `.env.example` to `.env.local` and configure:

- `NEXT_PUBLIC_WHATSAPP_NUMBER`: WhatsApp destination in international digits only, e.g. `2547XXXXXXXX`. Do not include plus signs or spaces.
- `NEXT_PUBLIC_CONTACT_EMAIL`: approved public business email address. Leave empty until confirmed.
- `NEXT_PUBLIC_SITE_URL`: canonical website origin after the domain is configured.
- `NEXT_PUBLIC_GA_MEASUREMENT_ID`: optional Google Analytics 4 measurement ID.
- `DATABASE_URL`: private PostgreSQL connection string. Never expose this as a `NEXT_PUBLIC_` variable.
- `PGSSLMODE`: set to `require` only if the database provider requires TLS.

Until a real WhatsApp number is configured, WhatsApp links open with the prefilled introductory message but no recipient.

## Contact form and lead storage

The form does not fake success. It writes enquiries to the `contact_leads` PostgreSQL table and returns a clear configuration error until `DATABASE_URL` is set.

Create a dedicated PostgreSQL database for Horizon Workspaces, then run the schema once:

~~~bash
psql "$DATABASE_URL" -f db/schema.sql
~~~

The form captures name, email, phone, message and consent. Do not use the PigaGoodLook database or reuse another business's production database.

## Render deployment

1. Push the repository to GitHub.
2. In Render, create a Blueprint or Web Service using this repository.
3. Configure the environment variables listed above.
4. Create a dedicated Render PostgreSQL database and run `db/schema.sql` against it.
5. Set its connection string as the private `DATABASE_URL` environment variable on the web service.
6. Add the real WhatsApp number, approved public email and final site URL.
7. Deploy and test the form with a real test enquiry before advertising the website.

The included `render.yaml` creates a web service only. It does not provision a PostgreSQL database automatically.

## Conversion tracking

When `NEXT_PUBLIC_GA_MEASUREMENT_ID` is configured, the site sends:

- `whatsapp_click`
- `get_started_click`
- `pricing_section_view`
- `contact_form_submission`

Events are not sent unless Google Analytics is configured and the visitor opts in through the analytics preference banner. A visitor can reject analytics and still use the contact and WhatsApp links.

## Launch checklist

- Confirm the real business WhatsApp number and public email.
- Confirm supported devices, host specifications, included applications, usage limits and support hours.
- Approve the privacy notice, service terms, cancellation/refund terms and data-retention policy.
- Configure the dedicated PostgreSQL database and test lead storage.
- Configure the production domain and analytics only when ready.
- Replace starter stock photography with approved brand photography or original licensed imagery when available.

## Marketing accuracy

The website describes remote access to a computer hosted in the UK. It does not promise employment, UK residence, immigration status, work authorisation, guaranteed website access or exemption from employer/platform policies.
