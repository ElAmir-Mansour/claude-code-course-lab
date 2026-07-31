// A deliberately tiny router — no framework, so the whole request path
// is readable in one sitting. Lecture 1.3's onboarding question
// ("explain the request flow from HTTP handler down to the DB query")
// resolves to: server.js -> router.js -> middleware/tenant.js -> routes/* -> db/withTenant.
import { tenantMiddleware } from "./middleware/tenant.js";
import { listReports, createReport } from "./routes/reports.js";
import { usageSummary } from "./services/usage.js";

export async function route(req, res) {
  const url = new URL(req.url, "http://localhost");
  const ctx = tenantMiddleware(req, res);
  if (!ctx) return; // middleware already responded

  try {
    if (req.method === "GET" && url.pathname === "/api/v1/reports") {
      return json(res, 200, listReports(ctx));
    }
    if (req.method === "POST" && url.pathname === "/api/v1/reports") {
      const body = await readBody(req);
      return json(res, 201, createReport(ctx, body));
    }
    if (req.method === "GET" && url.pathname === "/api/v1/usage") {
      return json(res, 200, usageSummary(ctx));
    }
    json(res, 404, { error: "not found" });
  } catch (err) {
    json(res, err.status || 500, { error: err.message });
  }
}

function json(res, status, data) {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (c) => (raw += c));
    req.on("end", () => {
      try { resolve(raw ? JSON.parse(raw) : {}); } catch { reject(Object.assign(new Error("invalid JSON body"), { status: 400 })); }
    });
  });
}
