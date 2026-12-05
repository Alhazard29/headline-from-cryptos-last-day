// make.fun entry: The Headline From Crypto's Last Day
// Writes one headline to entry.txt in the output folder. Node 22, standard library only.
// The output folder is only created (if missing) and written into; its permissions and owner are never touched.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The final headline, chosen by pairwise comparison and one revision pass. One line, no trailing line break.
const ENTRY = `Crypto Ends at Zero; North Korea Asks FBI to Find the $6.3 Billion It Stole`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
