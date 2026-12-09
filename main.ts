// Late Again — one-line excuse generator.
//
// This entrypoint writes exactly one fixed excuse line to
// /output/entry.txt, terminated by a single newline.
//
// Guarantees:
//   - Node.js built-ins only (node:fs, node:path)
//   - no randomness, no network access, no external input
//   - byte-identical output on every run

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// The excuse itself, kept as one plain sentence.
const excuse =
  "I got stuck behind a funeral procession and it felt wrong to overtake the dead.";

// Serialize the excuse as a single newline-terminated line.
function renderLine(text: string): string {
  return text + "\n";
}

function main(): void {
  // Create the destination first so the write never fails on a
  // missing directory, then store the rendered line as UTF-8.
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, renderLine(excuse), "utf8");
}

main();
