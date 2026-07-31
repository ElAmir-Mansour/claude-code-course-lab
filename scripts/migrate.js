// Placeholder migration runner: prints what a real runner would apply.
// The /migrations folder is real SQL so CLAUDE.md's "NEVER edit /migrations
// by hand" rule and Module 9's blocking hook have a genuine target.
import { readdirSync, readFileSync } from "node:fs";
for (const f of readdirSync("migrations").sort()) {
  console.log(`applying ${f} (${readFileSync("migrations/" + f, "utf8").split("\n").length} lines)`);
}
console.log("migrations up to date (in-memory store: nothing to do)");
