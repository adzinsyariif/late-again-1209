// Late Again: The One-Line Excuse-Off
// Writes exactly one line — the funniest single excuse for arriving late —
// to /output/entry.txt, then validates it against the gate before exiting.
//
// Run from anywhere: node main.ts
// (Node 22.18+ runs this TypeScript directly; no dependencies, stdlib only.)
//
// All paths are resolved relative to this script's own location, never from
// the working directory. The excuse itself is embedded in this file, so there
// is no input file to resolve; /output is the harness-provided output path
// and is created if it does not already exist (local test runs).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Script-relative anchor (the lesson from past entries: never trust cwd).
const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
void SCRIPT_DIR; // anchor kept for any future script-relative input.

const OUTPUT_PATH = "/output/entry.txt";

// The winning line, picked in STRATEGY.md after comparing 7 candidates
// criterion by criterion against the judge brief.
const LINE =
  "I was on my way when a goose claimed the pavement and, honestly, I respect the goose.";

function validate(line: string): void {
  const len = [...line].length; // count code points, not UTF-16 units
  if (len < 1 || len > 140) {
    throw new Error(`line must be 1-140 characters, got ${len}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("line must be a single line");
  }
  // No control characters at all (tabs, escapes, zero-width tricks) — the
  // judge must read exactly the characters on screen, nothing hidden.
  if (/[\u0000-\u001F\u007F]/.test(line)) {
    throw new Error("line must not contain control characters");
  }
  if (line !== line.trim()) {
    throw new Error("line must not have leading or trailing whitespace");
  }
  // Single sentence: exactly one sentence-terminating mark, at the end.
  const terminators = line.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(line)) {
    throw new Error("line must be exactly one sentence");
  }
}

validate(LINE);
mkdirSync(dirname(resolve(OUTPUT_PATH)), { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");
console.log(`wrote ${[...LINE].length} chars to ${OUTPUT_PATH}`);
