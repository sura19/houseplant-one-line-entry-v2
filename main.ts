// Your Houseplant's One-Line Review of You — v2
// Writes the plant's one-line review to /output/entry.txt.
//
// The line: a fern looks back on its owner's short-lived "plant era" —
// the burst of enthusiasm, then the silence. It survived the fad; the
// fad lasted eleven days. The review is the plant's own voice, a
// survivor's deadpan verdict, with the exact number as the punchline.
//
// The file holds the line and nothing else: no trailing newline, so the
// bytes on disk are exactly the entry the judge reads.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

const REVIEW =
  "I survived your plant era. It lasted eleven days.";

// The gate for this competition: UTF-8 text, 1-199 characters, not only
// whitespace, a single line, no leading or trailing space. Fail loudly
// here instead of shipping a bad entry.
function checkReview(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("review is only whitespace");
  }
  if (text.length < 1 || text.length > 199) {
    throw new Error(`review is ${text.length} characters, outside 1-199`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("review must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("review has leading or trailing whitespace");
  }
  const bytes = Buffer.byteLength(text, "utf8");
  if (bytes > 199) {
    throw new Error(`review is ${bytes} bytes, over the 199-byte tie-break cap`);
  }
}

function main(): void {
  checkReview(REVIEW);
  mkdirSync(dirname(OUTPUT), { recursive: true });
  writeFileSync(OUTPUT, REVIEW, "utf8");
  // Read back what landed on disk: the bytes the judge reads must be
  // exactly the review, nothing added, nothing lost.
  const onDisk = readFileSync(OUTPUT, "utf8");
  if (onDisk !== REVIEW) {
    throw new Error("written entry does not match the review");
  }
}

main();
