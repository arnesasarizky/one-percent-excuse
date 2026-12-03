// The One Percent Excuse — make.fun entry (u-pad1221-the-one-percent-excuse-81abf91a)
//
// Writes exactly one line: the funniest excuse a laptop gives for dying at
// one percent battery. Deterministic: two runs produce byte-identical output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I faked 1% for three hours just to watch you panic, then died the second you opened the presentation. I had 40% the whole time.";

function main(): void {
  // Gate self-checks, mirroring the sealed scorer: UTF-8 text, 1-200 chars,
  // not only whitespace, exactly one line, no leading/trailing space.
  const chars = [...ENTRY];
  if (chars.length < 1 || chars.length > 200) {
    throw new Error(`entry is ${chars.length} characters, must be 1-200`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (ENTRY !== ENTRY.trim()) {
    throw new Error("entry has leading or trailing whitespace");
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");

  // Verify the written file matches the entry exactly.
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("written entry.txt does not match the entry exactly");
  }
}

main();
