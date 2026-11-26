import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The winning groan-off one-liner: a dog named Six Miles makes the
// daily-walk brag technically true.
const line =
  "I named my dog Six Miles, so now I can honestly say I walk Six Miles every single morning.";

// Gate check: the entry must stay a single line of at most 200 characters.
if (line.includes("\n") || line.length > 200) {
  throw new Error(`entry violates the one-line gate (${line.length} chars)`);
}

const outPath = "output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line + "\n", "utf8");

console.log(line);
