import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: a vampire sales pitch for sunscreen.
const ENTRY =
  "You've survived stakes, garlic, and holy water for six centuries — don't let a sunny afternoon be what finally gets you. SPF 100: eternity, uncrisped.";

// Gate self-check (kit RULES.txt): entry.txt must be UTF-8 text of
// 1-199 characters, not only white space, a single line with no
// trailing whitespace.
if (ENTRY.length < 1 || ENTRY.length > 199 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails gate: ${ENTRY.length} chars`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry has leading/trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} chars)`);
