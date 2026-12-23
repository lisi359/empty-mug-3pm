// Empty Mug, 3 PM: one text, at most 160 characters, from the mug
// itself begging for an afternoon refill. The mug has been demoted
// to pen holder since the morning standup, which is the grievance;
// the threat is mild and specific, which is the joke. 156/160.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const CAP = 160;
const line =
  "3:04 p.m. It's me, your mug. Empty since the 9 a.m. standup, I'm basically a pen holder with memories now. Refill me and I'll stop judging your screen time.";

function check(text: string): void {
  const n = [...text].length;
  if (n < 1 || n > CAP) throw new Error(`text must be 1-${CAP} chars, got ${n}`);
  if (/[\r\n]/.test(text)) throw new Error("must be one text, one line");
  if (!/3:04 p\.m\./.test(text)) throw new Error("must land at 3 PM");
  if (!/mug/.test(text)) throw new Error("the mug must identify itself");
  if (!/Refill/.test(text)) throw new Error("must beg for the refill");
}

check(line);
let dest = "/output/entry.txt";
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync(dest, line, "utf8");
} catch {
  dest = join(process.cwd(), "output", "entry.txt");
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, line, "utf8");
}
console.log(`empty mug text (${[...line].length}/${CAP}) -> ${dest}`);
