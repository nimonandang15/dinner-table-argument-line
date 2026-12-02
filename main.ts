import * as fs from "node:fs";

// One-line unpopular food opinion that could spark an argument at any
// dinner table. The joke attacks the sacred centrepiece itself: nobody
// defends the turkey, everyone defends the stuffing, and the whole table
// knows it but keeps up the pretence for tradition's sake. The line is
// a confession disguised as an observation — the speaker outs the room.
const text =
  "Nobody actually likes turkey, we all just show up for the stuffing and pretend the dry bird is tradition.";

// Gate: one line, 1-180 characters, UTF-8, not only whitespace.
// The line is 105 characters, all ASCII, so it is 105 bytes with no
// trailing newline. ASCII-only is deliberate: byte count equals char
// count, and a smaller text wins an exact tie on the leaderboard.
// No newline at the end: the gate counts the file's bytes as the entry.
if (text.length !== 105) {
  throw new Error(`Expected the 105-character line, got ${text.length}`);
}
if (text.length < 1 || text.length > 180) {
  throw new Error(`Expected 1-180 characters, got ${text.length}`);
}
if (text.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("Entry must be a single line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text, "utf8");
