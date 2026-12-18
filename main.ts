// Fresh replacement, approved 2026-12-18. Three grievances, none of
// them the stock litter complaint: an uncaught red dot, a bowl whose
// bottom was visible, and the final insult — the dog got a nickname.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const resignation =
  "Dear Management, I resign effective immediately: the red dot remains uncaught, my bowl was visible through the bottom, and the dog got a nickname.";

// Brief guard: at most 25 words, gate 1-200 characters.
const wordCount = resignation.trim().split(/\s+/).length;
if (wordCount > 25 || resignation.length > 200) {
  throw new Error(`letter is ${wordCount} words / ${resignation.length} chars`);
}

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), resignation + "\n", "utf8");
console.log(resignation);
