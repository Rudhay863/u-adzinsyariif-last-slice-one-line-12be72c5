// Last Slice, One Line — make.fun bounty entry.
// Writes a single line, in the voice of the last slice of pizza
// nobody took, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Nobody took me because everyone's too polite to take the last slice — so here I sit in the box, a monument to good manners.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
