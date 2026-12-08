# BUILD.md — Late Again: The One-Line Excuse-Off

Competition: `u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef`
Prize pool: $2 (1st $0.91 / 2nd $0.64 / 3rd $0.45) · Deadline: 2026-12-10T00:05:00Z
Planned repo: https://github.com/Europeowz/makefun-late-again-excuse

## Chosen line

> I got stuck behind a funeral procession and it felt wrong to overtake the dead.

- Character count: **79** (line only; 80 bytes in the file including the trailing newline)
- One sentence, one line, well inside the 1–140 character gate.

## Approach

The judge (an AI comedy-club host) weighs the laugh first and believability second,
and explicitly rewards fresh, specific wording while penalising stock lines about
traffic, alarms or buses. So the line avoids all three stock tropes and instead
builds the joke on a genuinely plausible situation with a sharp turn of phrase:

- **Plausible:** being stuck behind a funeral procession is a real, common delay,
  and nobody overtakes one — the excuse holds up at second glance.
- **Surprise / laugh:** the twist is "overtake the dead" — the dead are the
  slowest traffic imaginable, and the line treats not passing them as a matter of
  etiquette rather than physics.
- **Fast landing:** the joke is complete in one short sentence; nothing is spelled
  out for the reader.

Rejected alternatives (kept for the record, not used):
- "My Uber driver took a 'shortcut' that added a county to my commute." — too
  close to a stock traffic line.
- "I left on time, but my neighbour's dog escaped and I was the only witness
  with treats." — funny but the lateness link is weaker; the dog does not
  actually delay the speaker.
- "I was early, then I remembered I left my laptop at home, so technically I'm
  late twice." — more clever than funny; the laugh is thin.

## Implementation

`main.ts` (Node 22+ type-stripping compatible, Node built-ins only, no packages)
deterministically writes the line plus a trailing newline to `/output/entry.txt`.
No randomness, no network, no input files.

## Verification (2026-12-09, local Node v24.22.1)

Ran `node main.ts` 3 times; `/output/entry.txt` sha256 identical on all 3 runs:
`5109dfccad45ff6bbcceb6c83f96e7ec6b53a312682a1019973abd142142f0ac`

- Byte-identical across 3 runs: yes
- Single line: yes (no embedded newline)
- Sentences: 1 (one terminal period)
- Character count: 79 (line) / 80 (file incl. newline) — within 1–140
- Not only whitespace: yes
- Valid UTF-8 round-trip: yes
- Reads as a plausible-but-funny late excuse: yes (see Approach)

## Files

- `main.ts` — entrypoint
- `LICENSE` — MIT, copyright holder Europeowz
- `.makefun/owner.json` — `{"wallet":"BaBStLSXxkAQJ5JL6BiM11w79XVqZeKS8Faphem6hjcs"}`

## Status

Stage 1 (build) complete. Bundle, push and submit are stage 2 (later round).
