// The Funniest Three-Word Production Outage Alert
// v2 (final): revised line after comparing seven candidates in
// docs/candidates.md against the five judge criteria. The v1 draft
// ("Pager Screamed Again (3 a.m. really hates me)") was rejected for
// a weak third word and a generic parenthetical; the final line
// personifies prod itself and doubles the joke in the parenthesis.

import * as fs from "node:fs";
import * as path from "node:path";

const LINE = "Prod Said Nope (traffic vanished, so did my sleep)";

function validate(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  const paren = line.indexOf("(");
  if (paren === -1) {
    throw new Error("entry must contain a parenthetical reason");
  }
  if (!line.endsWith(")")) {
    throw new Error("parenthetical must close the line");
  }
  const words = line
    .slice(0, paren)
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0);
  if (words.length !== 3) {
    throw new Error(`expected exactly 3 words before "(", got ${words.length}`);
  }
}

validate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || path.join(process.cwd(), "output");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars: ${LINE}`);
