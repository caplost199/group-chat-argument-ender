// The One Reply That Ends Any Group-Chat Argument
// A deadpan referee ruling with concrete consequences nobody wants to trigger.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Referee ruling: argument suspended. Admin just sent the screenshot to Mum; next voice note chooses the holiday hotel and pays the deposit. Case closed.";

const words = line.trim().split(/\s+/).filter(Boolean);
if (line.length < 1 || line.length > 280) {
  throw new Error(`Line must be 1-280 characters, got ${line.length}`);
}
if (words.length > 25) {
  throw new Error(`Line must be at most 25 words, got ${words.length}`);
}
if (/[\r\n]/.test(line)) {
  throw new Error("Line must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
