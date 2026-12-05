// One-Sentence Moon Restaurant Review — make.fun entry.
//
// Writes a single-sentence review of the Moon as a restaurant to
// /output/entry.txt: a verdict, a complaint, a recommendation, the
// atmosphere and the bill, all in one breath. Pure standard library,
// fully deterministic, no network, no clock, no randomness.
//
// The entry is validated before it is written: exactly one sentence,
// 1–240 characters, no trailing newline. A failing check aborts the
// program with a non-zero exit instead of writing a bad entry.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "Five stars for the Earthrise view, zero for the regolith soup, but at $12,000 a plate in one-sixth gravity, the floating dumplings alone are worth the trip.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 240;

function fail(message: string): never {
  console.error(`entry validation failed: ${message}`);
  process.exit(1);
}

function validateEntry(text: string): void {
  if (text.length < MIN_LENGTH || text.length > MAX_LENGTH) {
    fail(`length ${text.length} is outside ${MIN_LENGTH}–${MAX_LENGTH} characters`);
  }
  if (text.endsWith("\n") || text.endsWith("\r")) {
    fail("entry must not end with a newline");
  }
  if (text.trim() !== text) {
    fail("entry must not have leading or trailing whitespace");
  }
  // Exactly one sentence: one terminal period, at the very end, and
  // no other sentence-ending punctuation anywhere inside.
  const body = text.slice(0, -1);
  if (!text.endsWith(".")) {
    fail("entry must end with a single period");
  }
  if (/[.!?]/.test(body)) {
    fail("entry must contain exactly one sentence");
  }
}

function writeEntry(text: string): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

function main(): void {
  validateEntry(REVIEW);
  writeEntry(REVIEW);
}

main();
