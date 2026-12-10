// cat-line-01 — make.fun entry for "Describe Your Cat in One Line"
// (u-jackxyz72-describe-your-cat-in-one-line-96d0b02e).
//
// Node 22, standard library only. Writes one line describing the cat
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Deterministic: no network, no model call, no randomness.
//
// Draft: a one-eyed orange tabby, a rice cooker bed, and a 4:12 a.m.
// demand for exactly three sips from the bathroom tap.
// Revision 1: cut the stock "steals hair ties" crime; the cooker is
// now unplugged (safer, stranger, more his) and he enforces the tap
// ritual by sitting on my chest — behaviour, not just a list.
// Revision 2: dropped the flat "is a ... who" frame and "sharp" so
// the line can end on the rule that makes him unmistakable — three
// sips, never four.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 200;

const LINE =
  "Miso, a one-eyed orange tabby with a kinked tail, sleeps in the unplugged rice cooker and at 4:12 a.m. sits on my chest screaming until the bathroom tap runs for exactly three sips, never four.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  const text = LINE.trim();
  if (text.length < 1 || text.length > LIMIT) {
    throw new Error(
      `entry line is ${text.length} characters, outside the 1-${LIMIT} gate`,
    );
  }
  if (!/\S/.test(text)) {
    throw new Error("entry line is blank");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
