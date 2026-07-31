import { test } from "node:test";
import assert from "node:assert/strict";
import { usageSummary } from "../../src/services/usage.js";

test("usageSummary totals only the tenant's own days", () => {
  const acme = usageSummary({ tenantId: "t-acme", quota: 100 });
  assert.equal(acme.total, 107); // 41 + 66
  assert.equal(acme.over_quota, true);
});

test("a tenant past its quota reports over_quota=true", () => {
  const globex = usageSummary({ tenantId: "t-globex", quota: 20 });
  assert.equal(globex.total, 25);
  assert.equal(globex.over_quota, true); // 25 > 20
});
