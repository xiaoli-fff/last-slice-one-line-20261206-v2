import { mkdirSync, writeFileSync } from "node:fs";

// The line is built from two beats: the setup (being saved for later)
// and the payoff (the escape, riding out on the dog's nose).
const setup = "They saved me for later — so later, I saved myself:";
const payoff =
  "when the lid lifted, I was already riding out on the dog's nose.";

/** Join the two beats with a single space — the line's only separator. */
function joinBeats(a: string, b: string): string {
  return `${a} ${b}`;
}

const line = joinBeats(setup, payoff);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
