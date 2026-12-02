// Apakah semua air sama? — make.fun entry (program/v1).
// Writes one single-line Indonesian answer to /output/entry.txt.
// REVISED (draft 2, after critique): boss-overtime scene, not caught lying.
// Critique of draft 1: "tawar" is a soft final taste word and "ketahuan
// bohong" is a generic scene — the turn lands but does not sting. The
// overtime scene is sharper and instantly recognisable (everyone has seen
// that face), and "paling pahit" is a stronger final taste word than
// "tawar": the triple parallel (air mata / air kelapa / air muka) stays,
// the punch gets bitter. 92 chars, one line.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Tidak. Air mata asin, air kelapa manis, dan air muka bosmu waktu minta lembur itu yang paling pahit.";

// Guard: a single line, no stray whitespace, so the entry is always one
// clean line even if the text is edited later.
const TEXT = LINE.trim().replace(/\s+/g, " ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
console.log(TEXT);
