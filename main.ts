import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-sentence excuse, 162 characters, under the 200-character gate.
const entryLine = "Sorry, I read your text in the shower, composed a perfect reply in my head, and my brain filed it under 'sent' with the confidence of a man who has never checked.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entryLine, "utf8");
