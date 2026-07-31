import { withTenant } from "../db/index.js";

// Aggregate this tenant's report generation.
// NOTE for students: aggregates come from usage_daily, never from
// audit_entries (append-only, unindexed for this) — the erp-data-model
// skill in Module 10 documents exactly this.
export function usageSummary(ctx, days = 7) {
  const db = withTenant(ctx);
  const rows = db.usageDaily();
  const total = rows.reduce((sum, r) => sum + r.reports_generated, 0);
  return { days, total, over_quota: total > ctx.quota };
}
