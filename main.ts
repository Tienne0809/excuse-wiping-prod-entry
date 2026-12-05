// The Excuse You Blurt Out After Wiping Production — make.fun bounty
// u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae
// The entry IS the line: one spoken-sounding excuse, at most 140 chars.
import { mkdirSync, writeFileSync } from "node:fs";

// One deterministic line: the excuse blurted out the instant prod is gone.
// Staging tab, same favicon, misplaced trust — the whole joke in 94 chars.
function writeEntry(): string {
  const excuse =
    "I deleted prod because the staging tab had the same favicon and I trust favicons with my life.";
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", excuse, "utf8");
  return excuse;
}

writeEntry();
