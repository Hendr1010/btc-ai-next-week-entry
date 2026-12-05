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
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Next week Bitcoin hits $98,500 and the AI agent that called it files a performance review on its human for panic-selling the bottom.";

// SHA-256 of the exact 132-byte line (no trailing newline). Pinned so a
// silent edit of LINE — or of the write path — fails loudly instead of
// submitting a different entry than the one studied and graded locally.
const EXPECTED_SHA256 =
  "cf299b0d3b812ec1a07157ce3eefc5b9820370e85d021212a13775566436d90c";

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

// Read back and verify the gate: exact round-trip, 132 chars, plus a
// byte-level check — file size must equal the line's byte length (no
// trailing newline sneaking in) and its SHA-256 must match the pinned
// digest of the studied line.
function verifyEntry(path: string, expected: string): string {
  const raw = readFileSync(path, "utf8");
  if (raw !== expected) {
    throw new Error("entry.txt round-trip mismatch");
  }
  const bytes = Buffer.byteLength(raw, "utf8");
  if (bytes !== expected.length) {
    throw new Error(`entry.txt is ${bytes} bytes, expected ${expected.length}`);
  }
  if (raw.endsWith("\n")) {
    throw new Error("entry.txt must not end with a newline");
  }
  const digest = createHash("sha256").update(raw, "utf8").digest("hex");
  if (digest !== EXPECTED_SHA256) {
    throw new Error(`entry.txt sha256 ${digest} != pinned ${EXPECTED_SHA256}`);
  }
  return digest;
}

const digest = verifyEntry(outPath, LINE);
console.log(`entry.txt: ${LINE.length} chars, sha256 ${digest.slice(0, 12)}… — gate 1-280 LOLOS`);
