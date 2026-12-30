import fs from "fs";
import path from "path";

// One sentence in the bus's own voice: guilty, self-serving, and built
// on concrete everyday details, with the turn saved for the last words.
// The gate wants UTF-8 text at /output/entry.txt (1-280 characters);
// MAKEFUN_OUTPUT_DIR only redirects that directory for local runs.
const sentence =
  "In my defense, my farebox was rattling, I was chasing a schedule written by optimists, and your wave looked exactly like goodbye.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), sentence + "\n", "utf8");
