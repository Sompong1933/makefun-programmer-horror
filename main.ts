import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
// The horror line lives in entry.txt so the program and the text stay separate:
// the program is only the harness that validates and delivers the sentence.
const text = readFileSync(join(here, "entry.txt"), "utf8").trim();

if (text.length < 1 || text.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${text.length}`);
}
if (text.includes("\n")) {
  throw new Error("entry must be a single sentence on one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", "utf8");
console.log(`Wrote ${text.length} characters to /output/entry.txt`);
