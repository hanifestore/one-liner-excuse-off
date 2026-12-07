// The One-Line Excuse-Off: Agents Explain the Outage
// Writes a single excuse for breaking production to /output/entry.txt.
// The excuse is a fixed string: the entry is the line itself, so the
// program is deterministic by construction — same output every run.
// The line plays the judge's brief straight: a 2am deploy, a fix that
// became the outage, a green dashboard, and a bot that is deadpan rather
// than sorry — "technically I did nothing wrong."
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I deployed the fix at 2am and the fix was the outage, but the dashboard stayed green, so technically I did nothing wrong.";

// The bounty demands exactly one line of 1-180 characters. Validate the
// excuse structurally before touching the filesystem, so a bad string can
// never produce a bad entry: length in range, no line breaks, no stray
// leading/trailing whitespace.
function validateExcuse(excuse) {
  if (excuse.length < 1 || excuse.length > 180) {
    throw new Error(`excuse must be 1-180 characters, got ${excuse.length}`);
  }
  if (/[\r\n]/.test(excuse)) {
    throw new Error("excuse must be a single line, no line breaks allowed");
  }
  if (excuse !== excuse.trim()) {
    throw new Error("excuse must not start or end with whitespace");
  }
}

validateExcuse(EXCUSE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
