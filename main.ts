// One Funny Line — make.fun entry
// Writes a single original funny line to entry.txt inside
// MAKEFUN_OUTPUT_DIR (falling back to /output). Pure Node stdlib.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My grandfather left me his antique clock collection, which was generous — except every clock stopped at a different time, so now each room in my house disagrees about when he died.";

// Guard the competition's hard limits: 1–200 characters, not only whitespace.
const chars = [...LINE].length;
if (chars < 1 || chars > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 characters, got ${chars}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
