// Texts From Your Future Self — entry program.
// Writes one funny text message from your future self (<200 chars) to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "It's you from ten years ahead. Stop watering the cactus. It's plastic, and you've been apologizing to it every Sunday since March.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Count characters as code points, so the gate's 1-200 limit is measured the same way.
const chars = [...TEXT].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry must be 1-200 characters, got ${chars}`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
// One text message means one line: any line break would split it in two.
if (/[\r\n]/.test(TEXT)) {
  throw new Error("entry must be a single line with no line breaks");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
