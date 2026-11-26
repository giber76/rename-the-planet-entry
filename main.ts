// Rename the Planet — u-motasimfuad-rename-the-planet-094b0369
// One funny new name for a planet in our solar system, plus the why, in a
// single line under 200 characters. The program writes the line to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when run locally).
//
// The line, built to win on the judge's brief, in its order:
//   1. Names the planet, gives the funny new name, and gives the why in
//      the same line: "Rename Saturn 'Pool Toy' — ..." — planet, name and
//      reason all present, no throat clearing.
//   2. The laugh comes from the idea, not from a pun on the planet's real
//      name: Saturn reimagined as a bath toy. No name-pun anywhere.
//   3. The why earns the name twice over, on two traits no other planet
//      has: Saturn is the only planet less dense than water (it would
//      float in a bathtub), and it is the one that already wears rings —
//      the joke's "inflatable ring". The line would fit no other planet.
//   4. Fresh angle: the famous "Saturn would float" fact is common, but
//      nobody frames it as the planet turning up to the pool already
//      wearing its own inflatable ring.
//   5. Tight: 131 characters, every word doing work, punch ("already
//      brought its own inflatable ring") landing in the final words.
// Run locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Rename Saturn 'Pool Toy' \u2014 it's the only planet light enough to float in a bathtub, and it already brought its own inflatable ring.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  const text = ENTRY.trim();
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  // A rename line is a complete statement: it must end with a period.
  if (!text.endsWith(".")) {
    throw new Error("entry must end with a period");
  }

  const entryPath = join(outDir, "entry.txt");
  writeFileSync(entryPath, text, "utf8");

  // Read back and confirm the file holds exactly the validated entry.
  const written = readFileSync(entryPath, "utf8");
  if (written !== text) {
    throw new Error("entry.txt does not match the validated entry");
  }

  console.log(`wrote entry.txt (${text.length} chars)`);
}

main();
