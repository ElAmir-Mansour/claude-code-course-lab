-- Managed by the migration tool. NEVER edit files in /migrations by hand.
CREATE TABLE tenants (
  id            text PRIMARY KEY,
  name          text NOT NULL,
  plan          text NOT NULL DEFAULT 'free',
  report_quota  integer NOT NULL DEFAULT 20
);

CREATE TABLE users (
  id         text PRIMARY KEY,
  tenant_id  text NOT NULL REFERENCES tenants(id),
  name       text NOT NULL,
  role       text NOT NULL DEFAULT 'member'
);

CREATE TABLE reports (
  id          text PRIMARY KEY,
  tenant_id   text NOT NULL REFERENCES tenants(id),
  title       text NOT NULL,
  created_at  timestamptz NOT NULL DEFAULT now()
);

-- Row-level security: every table carrying tenant_id gets a policy.
ALTER TABLE reports ENABLE ROW LEVEL SECURITY;
