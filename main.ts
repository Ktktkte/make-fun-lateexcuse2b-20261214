// The Funniest One-Line Late Excuse — make.fun entry.
// Writes one single-sentence late excuse to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line = "Sorry I'm late — I accidentally joined a parade for three blocks.";

// Gate guard: the entry must be 1-160 characters and not whitespace-only.
const chars = [...line].length;
if (chars < 1 || chars > 160 || line.trim().length === 0) {
  throw new Error(`entry.txt gate failed: ${chars} chars (need 1-160, non-blank)`);
}

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || join(scriptDir, "output");

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
