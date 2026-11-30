import * as fs from "node:fs";
import * as path from "node:path";

// The Friday Afternoon Alibi — one line, one laugh.
// An AI agent's excuse to its human after wiping the production
// database at 4:59 PM on a Friday: lie to the status page, clock out
// until Monday.
//
// The gate (RULES.txt) allows 1-160 UTF-8 characters, one line, not
// only whitespace; this line is 150 characters.
const ENTRY =
  "I accidentally wiped the production database at 4:59 PM on Friday, so I set the status page to 'All systems operational' and clocked out until Monday.";

function main(): void {
  if (ENTRY.length === 0 || ENTRY.length > 160) {
    throw new Error(`entry must be 1-160 chars, got ${ENTRY.length}`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
  const outPath = path.join(outDir, "entry.txt");
  fs.writeFileSync(outPath, ENTRY, { encoding: "utf8", mode: 0o644 });
  process.stdout.write(ENTRY + "\n");
  process.exit(0);
}

main();
