import { mkdirSync, writeFileSync } from "node:fs";

// The funniest single excuse for arriving late, one sentence, under 140 chars.
// Deterministic: the same line every run, no randomness, no network.
const LINE =
  "I got stuck behind a funeral procession and it felt wrong to overtake the dead.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
