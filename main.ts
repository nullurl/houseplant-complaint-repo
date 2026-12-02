// The Houseplant's Complaint, One Line — a thirsty houseplant texts its owner
// after a week without water. Writes the line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR). Gate: 1-140 characters, at most 20 words.
// Voice: deadpan self-pity with a threat — the plant drinks its own tears,
// finds them inadequate, and offers the owner a plastic replacement.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I've started drinking my own tears, and honestly, they're not cutting it. Bring water or buy a plastic plant.";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${LINE.length}`);
}
const WORDS = LINE.trim().split(/\s+/).length;
if (WORDS > 20) {
  throw new Error(`entry must be at most 20 words, got ${WORDS}`);
}
if (!LINE.trim()) {
  throw new Error("entry must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");
// Read back and confirm the file holds exactly the line we meant to submit.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the line");
}
console.log(`wrote ${LINE.length} characters to ${outPath}`);
