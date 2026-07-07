// Quick demo: validate every example. Run with:  npm run demo
// (uses Node's native TypeScript stripping; requires Node 22.6+)
import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { validate } from "./src/validator.ts";

const here = dirname(fileURLToPath(import.meta.url));
const dir = join(here, "examples");

for (const file of readdirSync(dir).filter((f) => f.endsWith(".pine"))) {
  const code = readFileSync(join(dir, file), "utf8");
  const { counts, verdict } = validate(code);
  const score = Math.max(0, Math.min(100, 100 - (counts.critical * 35 + counts.high * 18 + counts.medium * 8 + counts.info * 2)));
  console.log(`${file.padEnd(28)} Health ${String(score).padStart(3)}/100  —  ${verdict}`);
}
