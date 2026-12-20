// A five-star review for a clock that does exactly one job:
// scream at 6:30, absorb four snoozes, and take the blame.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "Five stars: screams at 6:30, survives 4 snoozes, and still takes the blame like a pro.";

const CAP = 140;
const length = [...review].length;
if (length < 1 || length > CAP) {
  throw new Error(`review runs ${length} chars, past the ${CAP} cap`);
}
if (review.includes("\n")) {
  throw new Error("review must stay on one line");
}

const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), review, "utf8");
