// monday-morning-commit-message — make.fun entry
// Writes one sentence, in the voice of a git commit message, explaining
// why production broke on Monday morning, to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Node 22, no dependencies.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "fix: production broke Monday morning because the entire deploy pipeline was one engineer named Dave, and Dave called in sick";

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

const trimmed = ENTRY.trim();
if (trimmed.length === 0) fail("entry is empty or only whitespace");
if (ENTRY.length < 1 || ENTRY.length > 200) {
  fail(`entry must be 1-200 characters, got ${ENTRY.length}`);
}
if (/\n/.test(ENTRY)) fail("entry must be a single line");
if (!/^[a-z]+:/.test(ENTRY)) fail("entry must open in commit-message voice (prefix: ...)");
// One sentence only: exactly one sentence-ending full stop, at the end.
const stops = (ENTRY.match(/\./g) || []).length;
if (stops !== 0 && !ENTRY.endsWith(".")) fail("entry must be a single sentence");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read it back and confirm the file holds exactly the entry we wrote.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) fail("read-back mismatch: entry.txt differs from the entry");
console.log(`wrote ${ENTRY.length} chars (${Buffer.byteLength(ENTRY, "utf8")} bytes) to ${outPath}`);
console.log(`entry: ${ENTRY}`);
