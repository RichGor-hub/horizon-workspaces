-- Dedicated Horizon Workspaces enquiry table. Run this once on its own database.
CREATE TABLE IF NOT EXISTS contact_leads (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(40) NOT NULL,
  message TEXT NOT NULL,
  consent BOOLEAN NOT NULL DEFAULT FALSE,
  consent_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  source VARCHAR(80) NOT NULL DEFAULT 'website',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS contact_leads_created_at_idx
  ON contact_leads (created_at DESC);

ALTER TABLE contact_leads
  ADD COLUMN IF NOT EXISTS consent_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

-- Dedicated early-access waitlist. Existing contact_leads rows remain untouched.
CREATE TABLE IF NOT EXISTS waitlist_signups (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(120),
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(40) NOT NULL,
  country VARCHAR(100) NOT NULL DEFAULT 'Kenya',
  location VARCHAR(160) NOT NULL,
  intended_use VARCHAR(120),
  consent BOOLEAN NOT NULL DEFAULT FALSE,
  consent_at TIMESTAMPTZ,
  status VARCHAR(24) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'contacted', 'converted', 'unsubscribed')),
  source VARCHAR(80) NOT NULL DEFAULT 'website',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Normalise email uniqueness so casing cannot create duplicate registrations.
CREATE UNIQUE INDEX IF NOT EXISTS waitlist_signups_email_unique_idx
  ON waitlist_signups (LOWER(email));

CREATE INDEX IF NOT EXISTS waitlist_signups_created_at_idx
  ON waitlist_signups (created_at DESC);
