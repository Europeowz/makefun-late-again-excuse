// Late Again — one-line excuse generator.
//
// This entrypoint writes exactly one fixed excuse line to
// /output/entry.txt, terminated by a single newline.
//
// Why this excuse
// ---------------
// The line pairs an unimpeachable obstacle with a moral reason
// not to defeat it. A funeral procession cannot be hurried, and
// overtaking one would be monstrous — so the lateness is both
// fully explained and oddly noble. It is specific enough to
// picture (a slow cortege, a driver trapped behind it), short
// enough to say in one breath, and it never claims the speaker
// did anything wrong: the road, and respect for the dead, did
// all of it. Believable first, funny second — the laugh comes
// from the excuse being almost too respectful to question.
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
  // The file ends up holding the excuse plus its one newline —
  // 80 bytes, the same on every run and every machine.
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, renderLine(excuse), "utf8");
}

main();
