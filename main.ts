import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Rating: Exceeds Expectations. Incident log, 04:12: Agung asked me to 'make it funnier'. I did. He changed it back, then asked again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);

// Finisher touch (batch 45 #1): no logic change — output line stays byte-identical.
