import { withTenant } from "../db/index.js";

// GET /api/v1/reports — list the tenant's reports, newest first.
export function listReports(ctx) {
  const db = withTenant(ctx);
  return db
    .reports()
    .slice()
    .sort((a, b) => (a.created_at < b.created_at ? 1 : -1));
}

// POST /api/v1/reports — create a report for the tenant.
export function createReport(ctx, { title }) {
  if (!title || typeof title !== "string") {
    const err = new Error("title is required");
    err.status = 400;
    throw err;
  }
  const db = withTenant(ctx);
  const row = { id: "r-" + Math.random().toString(36).slice(2, 8), title, created_at: new Date().toISOString() };
  db.insert("reports", row);
  return row;
}
