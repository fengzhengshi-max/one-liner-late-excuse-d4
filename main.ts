// one-liner-late-excuse-d4: one sentence giving the funniest possible excuse
// for arriving late to a meeting. Writes it to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one sentence, no more than 199 characters.
const LINE =
  "Sorry I'm late \u2014 my GPS got into an argument with a road closure and took us both to couples therapy.";

// The gate only accepts 1 to 199 characters: refuse to write an invalid entry.
if (LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`Entry must be 1-199 characters, got ${LINE.length}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${outDir}/entry.txt`);
