// Minimal lint: syntax-checks every source file with node's parser.
// Enough for hooks demos (Module 9) without adding a dependency.
import { execSync } from "node:child_process";
import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith(".js") ? [p] : [];
  });
}
let failed = 0;
for (const f of [...walk("src"), ...walk("tests")]) {
  try { execSync(`node --check ${f}`, { stdio: "pipe" }); }
  catch (e) { failed++; console.error(`LINT FAIL ${f}\n${e.stderr}`); }
}
if (failed) process.exit(1);
console.log("lint: all files pass");
