import { test } from "node:test";
import assert from "node:assert/strict";
import { listReports, createReport } from "../../src/routes/reports.js";
import { store } from "../../src/db/index.js";

const ctx = { tenantId: "t-acme", plan: "pro", quota: 100 };

test("listReports returns newest first", () => {
  const rows = listReports(ctx);
  for (let i = 1; i < rows.length; i++) {
    assert.ok(rows[i - 1].created_at >= rows[i].created_at, "reports not sorted newest-first");
  }
});

test("createReport rejects a missing title with a 400", () => {
  assert.throws(() => createReport(ctx, {}), (e) => e.status === 400);
});

test("createReport writes a row scoped to the caller's tenant", () => {
  const before = store.reports.length;
  const row = createReport(ctx, { title: "New Report" });
  const saved = store.reports.find((r) => r.id === row.id);
  assert.equal(saved.tenant_id, "t-acme");
  store.reports.splice(before);
});
