import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Santa's backup reindeer is called Overtime — he's only ever called at 11:58 p.m. on Christmas Eve, and he's never once been paid for it.";

const characterCount = Array.from(entry).length;
if (characterCount === 0 || characterCount > 160) {
  throw new Error("Entry must contain 1 to 160 characters.");
}
if (/[\r\n\u0085\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must be a single line.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, { encoding: "utf8" });
