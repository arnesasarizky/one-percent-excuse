// The One Percent Excuse — make.fun entry (u-pad1221-the-one-percent-excuse-81abf91a)
//
// Writes exactly one line: the excuse a laptop gives for dying at one
// percent battery. The laptop speaks for itself, in first person, and
// spends its last scrap of power on the sentence you are reading instead
// of on the user's unsaved work. Deterministic: two runs produce
// byte-identical output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I'm at 1%, and I'm spending my last electron on this sentence instead of saving your novel.";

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

  // Verify the written file matches the entry exactly, byte for byte.
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("written entry.txt does not match the entry exactly");
  }
  if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(ENTRY, "utf8")) {
    throw new Error("written entry.txt differs from the entry in byte length");
  }
}

main();
