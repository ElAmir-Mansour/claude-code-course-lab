// Resolves the tenant from the `x-tenant-id` header and attaches ctx.
// Edge cases handled (Lecture 1.3 asks Claude to explain these):
//  - missing header        -> 400
//  - unknown tenant        -> 404
//  - everything downstream reads ONLY req.ctx, never the header again
import { findTenant } from "../db/index.js";

export function tenantMiddleware(req, res) {
  const tenantId = req.headers["x-tenant-id"];
  if (!tenantId) {
    res.writeHead(400, { "content-type": "application/json" });
    res.end(JSON.stringify({ error: "x-tenant-id header is required" }));
    return null;
  }
  const tenant = findTenant(tenantId);
  if (!tenant) {
    res.writeHead(404, { "content-type": "application/json" });
    res.end(JSON.stringify({ error: `tenant '${tenantId}' not found. Known ids: t-acme, t-globex, t-initech` }));
    return null;
  }
  return { tenantId: tenant.id, plan: tenant.plan, quota: tenant.report_quota };
}
