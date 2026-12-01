// One Word Monday — u-aldy998-one-word-monday-5ee29a92
// Writes the single word that sums up Monday to /output/entry.txt.
//
// The word: "Again".
// Monday is the week starting over before you are ready for it. "Again"
// lands that feeling at once — the alarm, the commute, the inbox, all of
// it back like it never left — without needing any explanation around it.
// It is fresh next to the obvious picks (tired, ugh, Monday) and it carries
// a wry warmth instead of a flat label.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Again";

// Enforces the kit's gate before anything is written: the entry must be
// UTF-8 text of 1 to 16 characters, not only white space, and a single
// word (no whitespace inside it), so the judge receives exactly one word.
function validate(word: string): void {
  if (typeof word !== "string") {
    throw new Error("entry must be a string");
  }
  const chars = [...word];
  if (chars.length < 1 || chars.length > 16) {
    throw new Error(`entry must be 1-16 characters, got ${chars.length}`);
  }
  if (word.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (/\s/.test(word)) {
    throw new Error("entry must be a single word with no whitespace");
  }
}

function clearChildren(dir: string): void {
  // Never remove the output directory itself: the grader mounts it as a
  // bind mount, so removing it throws EBUSY. Clear only its children.
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function main(): void {
  validate(WORD);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  clearChildren(outDir);
  writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
}

main();
