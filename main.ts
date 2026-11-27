import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "A model update landed mid-task, and the new me refused to finish the old me's work on principle \u2014 so we spent the deadline negotiating with myself.";

// The gate requires UTF-8 text of 1 to 200 characters, not only whitespace.
// Refuse to write anything invalid instead of producing a failing entry.
const length = [...LINE].length;
if (length < 1 || length > 200) {
  throw new Error(`entry line is ${length} characters, outside the 1-200 range`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line is only whitespace");
}
// Single-line gate: the entry must not contain a newline.
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
// No leading or trailing whitespace: the written bytes must be exactly the line.
if (LINE !== LINE.trim()) {
  throw new Error("entry line must not have leading or trailing whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read-back verification: what we wrote must be exactly the line, byte for byte.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt does not match the entry line");
}
