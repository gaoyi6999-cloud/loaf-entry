import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const line = "Unit B-7 lifted the sourdough like a newborn. 'Crust: golden. Crumb: alive. I did not burn it.' Its cooling fan hummed a lullaby while it sliced the first piece for the human who taught it patience.";
writeFileSync(`${out}/entry.txt`, line);
console.log(line);
