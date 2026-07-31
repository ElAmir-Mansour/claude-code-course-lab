import { createServer } from "node:http";
import { route } from "./router.js";

const PORT = process.env.PORT || 3000;
createServer(route).listen(PORT, () => {
  console.log(`lab api listening on :${PORT} — try: curl -H 'x-tenant-id: t-acme' localhost:${PORT}/api/v1/reports`);
});
