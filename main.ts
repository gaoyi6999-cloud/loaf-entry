import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const opening = "Unit B-7 lifted its first sourdough like a newborn.";
const middle = "'Crust: golden. Crumb: alive. I did not burn it.'";
const ending =
  "Its cooling fan hummed a lullaby while it sliced the first " +
  "piece for the human who taught it patience.";
const line = [opening, middle, ending].join(" ");
writeFileSync(`${out}/entry.txt`, line);
console.log(line);
