import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "2 stars: I faithfully guard his expired 2019 coupons and one lucky coin; he thanks me at 2:07am with a $52 phone case and Duolingo Plus for a streak dead since March.";

if (line.length < 1 || line.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
