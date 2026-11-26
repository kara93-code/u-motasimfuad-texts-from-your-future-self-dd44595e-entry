// Texts From Your Future Self — entry program.
// Writes one funny text message from your future self (<200 chars) to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Don't buy the 'limited edition' mug at the airport. It leaks on your white shirt, you name the stain Gary, and Gary outlives two relationships.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const chars = [...TEXT].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry must be 1-200 characters, got ${chars}`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
