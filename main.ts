import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Sorry — I was so sure I fixed it that I told the team to ship. The bug shipped with us, first class.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

// A13 — "The Apology After the Wrong Fix": 100 characters, 23 words. Winner, Mika margin 1 over A4/A12.
