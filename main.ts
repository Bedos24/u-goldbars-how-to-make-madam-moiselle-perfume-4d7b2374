// How to Make Madam Moiselle Perfume — make.fun entry.
// main.ts (Node 22, no dependencies, no network) writes one short DIY
// "inspired by" recipe for Madam Moiselle perfume to
// $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt when unset).
// The recipe is original, built from the public scent notes only —
// the commercial formula is proprietary. Fully deterministic: the
// same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Top: orange, mandarin, bergamot, orange blossom.
// Heart: Turkish rose, jasmine, ylang ylang, mimosa.
// Base: patchouli, white musk, vanilla, vetiver, tonka, opoponax.
const RECIPE =
  "Madam Moiselle: 30ml alcohol; top 3 orange 2 mandarin 2 bergamot 2 orange blossom; " +
  "heart 2 Turkish rose 2 jasmine 1 ylang ylang 1 mimosa; " +
  "base 2 patchouli 2 white musk 1 vanilla 1 vetiver 1 tonka 1 opoponax. " +
  "Rest 4 wks dark, shake weekly, strain, bottle. Patch-test; never ingest";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate accepts 1–280 characters; refuse to write an over-long
// recipe rather than submitting an entry that can never be judged.
if (RECIPE.length < 1 || RECIPE.length > 280) {
  throw new Error(`recipe is ${RECIPE.length} characters, must be 1-280`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), RECIPE, "utf8");
