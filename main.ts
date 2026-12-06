// The Excuse You Blurt Out After Wiping Production — make.fun entry.
// The joke is the reframe: not "I deleted it" but "I freed it" — a developer
// blurting a euphemism the instant the database is gone, and dragging the
// backups down with it. One line, inside the brief's 140-character gate.
// Writes the entry to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `I didn't delete production — I just freed the database from the burden of existence, and it took the backups with it.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's 140-char gate.
// Revision: header wording reviewed once more before submission; entry text unchanged.
