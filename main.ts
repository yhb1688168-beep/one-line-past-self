// One Line to Your Past Self Before That Trade — a make.fun one-line entry.
// This program writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output) for the sealed scorer to read.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Past me: do not put $5,000 into the coin a stranger in a Telegram group shilled you — it is down 90% by Tuesday and your rent is due Friday.";
const MAX_CHARS = 280;

const line = LINE.trim();
if (line.length < 1 || line.length > MAX_CHARS || line.includes("\n")) {
  throw new Error(
    `entry must be one line of 1-${MAX_CHARS} characters, got ${line.length}`,
  );
}

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote entry.txt (${line.length} characters)`);
