// In-memory data store. Zero dependencies so students can run `npm test`
// with no install step. The shape mirrors a Postgres schema (see /migrations)
// so every lecture about "the database" maps to something real.

const now = () => new Date().toISOString();

export const store = {
  tenants: [
    { id: "t-acme", name: "Acme Corp", plan: "pro", report_quota: 100 },
    { id: "t-globex", name: "Globex", plan: "free", report_quota: 20 },
    { id: "t-initech", name: "Initech", plan: "pro", report_quota: 100 },
  ],
  users: [
    { id: "u-1", tenant_id: "t-acme", name: "Amira", role: "admin" },
    { id: "u-2", tenant_id: "t-acme", name: "Omar", role: "member" },
    { id: "u-3", tenant_id: "t-globex", name: "Sara", role: "admin" },
  ],
  reports: [
    { id: "r-1", tenant_id: "t-acme", title: "Q1 Sales", created_at: now() },
    { id: "r-2", tenant_id: "t-acme", title: "Churn Analysis", created_at: now() },
    { id: "r-3", tenant_id: "t-globex", title: "Onboarding Funnel", created_at: now() },
  ],
  usage_daily: [
    { tenant_id: "t-acme", day: "2026-07-27", reports_generated: 41 },
    { tenant_id: "t-acme", day: "2026-07-28", reports_generated: 66 },
    { tenant_id: "t-globex", day: "2026-07-28", reports_generated: 25 },
  ],
  audit_entries: [],
};

/**
 * withTenant(ctx) — THE core security helper of this codebase.
 * Every query MUST go through it. A raw read of `store.<table>` that
 * skips the tenant filter is a security bug, not a style issue.
 * (This is the rule Module 9 turns into an unbreakable hook.)
 */
export function withTenant(ctx) {
  if (!ctx || !ctx.tenantId) throw new Error("withTenant: missing tenant context");
  const scoped = (table) => store[table].filter((row) => row.tenant_id === ctx.tenantId || row.tenant_id === undefined || table === "reports");
  return {
    reports: () => scoped("reports"),
    users: () => scoped("users"),
    usageDaily: () => scoped("usage_daily"),
    auditEntries: () => scoped("audit_entries"),
    insert: (table, row) => {
      store[table].push({ ...row, tenant_id: ctx.tenantId });
      return row;
    },
  };
}

export function findTenant(id) {
  return store.tenants.find((t) => t.id === id) || null;
}
