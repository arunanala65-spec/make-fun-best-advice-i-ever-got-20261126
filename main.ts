import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const text =
  "My father, who drove the night bus for thirty years, told me to arrive ten minutes early for the people I love, because lateness quietly tells them where they rank.";

const charCount = Array.from(text).length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`entry.txt must be 1 to 200 characters, got ${charCount}`);
}
if (text.trim().length === 0) {
  throw new Error("entry.txt must not be only whitespace");
}
if (!/[.!?]$/.test(text)) {
  throw new Error("entry.txt must be a single sentence ending in ., !, or ?");
}
const terminators = text.match(/[.!?]/g) ?? [];
if (terminators.length !== 1) {
  throw new Error(
    `entry.txt must be a single sentence, found ${terminators.length} sentence terminators`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, text, "utf8");
console.log(text);
