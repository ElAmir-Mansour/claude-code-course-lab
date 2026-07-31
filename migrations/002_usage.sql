-- Managed by the migration tool. NEVER edit files in /migrations by hand.
CREATE TABLE usage_daily (
  tenant_id          text NOT NULL REFERENCES tenants(id),
  day                date NOT NULL,
  reports_generated  integer NOT NULL DEFAULT 0,
  PRIMARY KEY (tenant_id, day)
);

CREATE TABLE audit_entries (
  id          bigserial PRIMARY KEY,
  tenant_id   text NOT NULL REFERENCES tenants(id),
  actor_id    text NOT NULL,
  resource    text NOT NULL,
  created_at  timestamptz NOT NULL DEFAULT now()
);
-- append-only: no UPDATE/DELETE grants in production.
