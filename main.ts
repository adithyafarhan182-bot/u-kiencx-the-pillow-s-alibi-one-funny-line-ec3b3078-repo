// The Pillow's Alibi: One Funny Line
// A pillow, finally given the stand, pleads its case in a single line.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARACTERS = 160;

// The alibi: years of drool and nightly reshaping, reframed as a
// courtroom plea — the delay was not kidnapping, it was self-defense.
const alibi =
  "Your Honor, he drools on my face and punches me into shape nightly — holding him till nine wasn't kidnapping, it was self-defense.";

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be empty or only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const characters = [...line].length;
  if (characters > MAX_CHARACTERS) {
    throw new Error(
      `entry is ${characters} characters; the gate allows at most ${MAX_CHARACTERS}`,
    );
  }
}

function main(): void {
  validate(alibi);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, alibi, "utf8");
  const remaining = MAX_CHARACTERS - [...alibi].length;
  console.log(
    `wrote ${[...alibi].length} characters to ${OUTPUT_PATH} (${remaining} to spare under the ${MAX_CHARACTERS}-character gate)`,
  );
}

main();
