import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Entry for make.fun bounty "The Dog Reviews the Mailman".
// Writes exactly one line: a dog's one-star review of the mailman.
// The text is a single fixed string (116 chars, under the 200-char gate)
// with no trailing newline, so the output file is byte-identical to it.
const ENTRY =
  "One star. He comes every day, smells like every dog on the street, and has never once shared the treats. Suspicious.";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY);
