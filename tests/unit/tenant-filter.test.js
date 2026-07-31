import { test } from "node:test";
import assert from "node:assert/strict";
import { withTenant, store } from "../../src/db/index.js";

test("withTenant scopes reports to the tenant", () => {
  const acme = withTenant({ tenantId: "t-acme" });
  const rows = acme.reports();
  assert.ok(rows.length >= 2);
  for (const r of rows) assert.equal(r.tenant_id, "t-acme");
});

test("two tenants never see each other's rows", () => {
  const acme = withTenant({ tenantId: "t-acme" }).reports().map((r) => r.id);
  const globex = withTenant({ tenantId: "t-globex" }).reports().map((r) => r.id);
  for (const id of acme) assert.ok(!globex.includes(id), `report ${id} leaked across tenants`);
});

test("withTenant throws without a tenant context", () => {
  assert.throws(() => withTenant(null));
  assert.throws(() => withTenant({}));
});

test("insert stamps the tenant id — a row can never be written unscoped", () => {
  const before = store.reports.length;
  const db = withTenant({ tenantId: "t-initech" });
  db.insert("reports", { id: "r-test", title: "tmp", created_at: "2026-01-01" });
  const added = store.reports.find((r) => r.id === "r-test");
  assert.equal(added.tenant_id, "t-initech");
  store.reports.splice(before); // cleanup
});
