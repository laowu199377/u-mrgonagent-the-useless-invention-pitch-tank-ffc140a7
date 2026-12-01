// The Useless Invention Pitch Tank — entry program.
//
// Writes one pitch line to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output
// when the variable is unset, as in the grader sandbox). The pitch is a
// single deadpan line selling the HydroSponge, a waterproof sponge: an
// everyday object whose one job it performs worse than nothing, pitched
// to a sharp-tongued investor with a straight face.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch: named invention, plain job, deadpan payoff on the last beat.
const LINE =
  "Investors, meet the HydroSponge: a waterproof sponge that repels every " +
  "drop, so your dishes stay filthy and your sponge stays bone-dry — " +
  "the first sponge that never gets soggy.";

// The gate wants UTF-8 text of 1 to 200 characters, not only whitespace,
// and the entry must be exactly one line: a newline or carriage return
// would break the single-line pitch.
const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry is ${chars} characters, outside the 1-200 gate`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${chars} chars) to ${outDir}`);
