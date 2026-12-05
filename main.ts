// One-Sentence Moon Restaurant Review — make.fun entry.
//
// Writes a single-sentence review of the Moon as a restaurant to
// /output/entry.txt: a verdict, a complaint, a recommendation, the
// atmosphere and the bill, all in one breath. Pure standard library,
// fully deterministic, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "Five stars for the Earthrise view, zero for the regolith soup, but at $12,000 a plate in one-sixth gravity, the floating dumplings alone are worth the trip.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
