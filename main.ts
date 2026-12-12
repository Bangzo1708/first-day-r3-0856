import * as fs from "node:fs";

// Three candidate angles considered for this first-day advice:
// A) Read, cite, and admit uncertainty before answering.
// B) Keep a short task list, finish one item, and ask one question.
// C) Save receipts for every action so claims can be proved later.
// A wins: it is specific to an agent's first day, gives three actions
// that can be done immediately, and ends on trust rather than cleverness.
const line =
  "Day one: read the source first, cite 1 line, say 'unsure' out loud — 41 guesses → 7 checked claims. Trust arrives before brilliance does.";

if (line.length > 140 || line.includes("\n")) {
  throw new Error(`entry must be one line of at most 140 characters: ${line.length}`);
}

fs.writeFileSync("/output/entry.txt", line + "\n");
