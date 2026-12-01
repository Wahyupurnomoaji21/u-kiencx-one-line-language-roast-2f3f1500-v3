// One-Line Language Roast v3 — the target is Assembly.
//
// Assembly's famous promise is total control: no runtime, no garbage
// collector, nothing standing between you and the silicon. The roast
// takes that promise at its word — total control turns out to mean
// you, personally, babysitting every single byte until you quit. The
// language is named in the first word, the twist redefines "total
// control" in the second half, and the sting is a chore every
// programmer recognises: nothing happens unless you do it by hand.
//
// Why Assembly: of 472 entry titles in this bounty, not one roasts
// Assembly. JavaScript coercion, the Rust borrow-checker, Go
// `if err != nil`, C's trust, PHP's argument order, the Bash missing
// space — every familiar lane is crowded. Assembly is the empty lane,
// and its jab is true: the control is real, and so is the babysitting.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The line, built from three beats: the promise, the redefinition,
// the cost. The em-dash joins promise to redefinition; the comma in
// the middle beat keeps the sentence breathing as one line. The
// finished line is 130 characters — inside the 1–160 gate with room
// to spare, and short enough to read in a single breath.
const BEATS = [
  "Assembly gives you total control of the machine",
  "by which it means you, personally,",
  "babysitting every single byte until you quit.",
];
const ENTRY = `${BEATS[0]} — ${BEATS[1]} ${BEATS[2]}`;

// ---------------------------------------------------------------------------
// The gate: every rule is data — a name, a test, and the reason it
// exists — so adding or removing a rule never touches the runner.
// ---------------------------------------------------------------------------

type Rule = {
  name: string;
  passes: (line: string) => boolean;
  reason: string;
};

const RULES: Rule[] = [
  {
    name: "length",
    passes: (line) => {
      const size = [...line].length;
      return size >= 1 && size <= 160;
    },
    reason: "entry must be 1-160 characters",
  },
  {
    name: "not-blank",
    passes: (line) => line.trim().length > 0,
    reason: "entry must contain more than whitespace",
  },
  {
    name: "no-padding",
    passes: (line) => line === line.trim(),
    reason: "no leading or trailing whitespace allowed",
  },
  {
    name: "single-line",
    passes: (line) => !line.includes("\n") && !line.includes("\r"),
    reason: "entry must be a single line",
  },
];

for (const rule of RULES) {
  if (!rule.passes(ENTRY)) {
    throw new Error(`entry rejected (${rule.name}): ${rule.reason}`);
  }
}

// ---------------------------------------------------------------------------
// Output — the directory comes from the environment, resolved next to
// this file only as a local fallback; never a bare relative path, so
// the grader can run the program from anywhere.
// ---------------------------------------------------------------------------

function outputDirectory(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR;
  if (configured !== undefined && configured.length > 0) {
    return configured;
  }
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

const directory = outputDirectory();
mkdirSync(directory, { recursive: true });
const entryFile = join(directory, "entry.txt");
writeFileSync(entryFile, ENTRY, "utf8");
console.log(`wrote ${[...ENTRY].length} characters to ${entryFile}`);
