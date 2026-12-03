// Sell Sunscreen to a Vampire entry: writes the one line to /output/entry.txt.
// Gate: 1-199 characters; the line is 84 characters (85 with trailing newline).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const line = "SPF 5000: the first sunscreen that lets a vampire do brunch without becoming brunch.\n";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line);
