// One Line, Anyone: Advice for a Fresh Start
// Writes one line of advice for someone starting over to /output/entry.txt.
// Node 22, standard library only, no dependencies. Deterministic: the same
// bytes on every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, parse } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "Do the smallest part of your fresh start badly today, because even a rough first try counts as starting.";

// The output directory is anchored on this script's own file location, never
// on process.cwd(): climb from the script's folder up to its filesystem
// root, then into /output. That lands on /output/entry.txt both on this
// machine and in the grader sandbox, wherever the repo is checked out.
const scriptDir = dirname(fileURLToPath(import.meta.url));
const root = parse(scriptDir).root;
const outDir = join(root, "output");
const outPath = join(outDir, "entry.txt");

// Refuse to write an entry the gate would reject instead of failing
// silently: the scorer needs 1-120 characters, not only whitespace, and a
// single sentence.
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`entry line is ${LINE.length} characters, must be 1-120`);
}
if (LINE.trim() !== LINE) {
  throw new Error("entry line has leading or trailing whitespace");
}
if ((LINE.match(/\./g) ?? []).length !== 1 || !LINE.endsWith(".")) {
  throw new Error("entry line must be exactly one sentence ending in a period");
}

mkdirSync(outDir, { recursive: true });
// Write exactly the line and nothing else: no trailing newline, so the
// file's bytes are the line itself.
writeFileSync(outPath, LINE, "utf8");
// Read it back and confirm the bytes on disk are exactly the line: a
// silent or partial write must fail loudly here, never ship a bad entry.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt on disk does not match the entry line");
}
