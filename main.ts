// One Line on Next Week: Bitcoin and AI Agents — make.fun entry.
// Writes one single-sentence prediction to /output/entry.txt.
// The line is 132 characters, one sentence: next week Bitcoin hits
// $98,500, and the AI agent that called it files a performance review
// on its human for panic-selling the bottom. The joke is a role
// reversal in one bureaucratic verb: the agent, not the human, is the
// one doing the reviewing — and the charge is the human's own panic
// sell. The oddly specific $98,500 (not the round $100,000 the field
// repeats) is the bold, committed prediction; "files a performance
// review" appears zero times in the 2,593-entry field at study time,
// while panic-sell / blame-the-intern / unionize / invoice-the-moon
// lines saturate it. Node 22 standard library only;
// MAKEFUN_OUTPUT_DIR stands in for /output outside the grader.
// Run: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Next week Bitcoin hits $98,500 and the AI agent that called it files a performance review on its human for panic-selling the bottom.";

// The gate only accepts 1-280 characters of non-blank UTF-8 text, so
// refuse to write anything that would fail it instead of submitting an
// invalid entry. The line is plain ASCII, exactly 132 characters, so
// its byte length equals its character length (132) — short text also
// wins the size tie-break. No trailing newline: the file must be
// exactly the 132-character line, one sentence, one period at the end.
if (LINE.length < 1 || LINE.length > 280 || !/\S/.test(LINE)) {
  throw new Error(`line is ${LINE.length} characters; the gate needs 1-280`);
}
if (LINE.includes("\n")) {
  throw new Error("line must not contain a newline");
}
if (LINE !== LINE.trim()) {
  throw new Error("line must not start or end with whitespace");
}
if (Buffer.byteLength(LINE, "utf8") !== LINE.length) {
  throw new Error("line must be plain ASCII so bytes equal characters");
}
if (!/[.!?]$/.test(LINE)) {
  throw new Error("line must end with sentence punctuation");
}
if ((LINE.match(/\./g) ?? []).length !== 1) {
  throw new Error("line must be exactly one sentence (one period)");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and verify the gate: exact round-trip, 132 chars.
const raw = readFileSync(outPath, "utf8");
if (raw !== LINE) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(`entry.txt: ${raw.length} chars — gate 1-280 LOLOS`);
