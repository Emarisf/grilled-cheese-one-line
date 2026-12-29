import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Butter outsides of two 1/2-inch sourdough slices edge-to-edge, fill with 2 oz grated 2:1 sharp cheddar-Gruyere, cook lidded on medium-low 3 minutes, flip 2-3, and fold its crisp cheese skirt back in.";

if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${entry.length}`);
}
if (entry.trim() !== entry || /[\r\n]/.test(entry)) {
  throw new Error("entry must be a single line without surrounding whitespace");
}
if ((entry.match(/\./g) ?? []).length !== 1 || !entry.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(
  `wrote ${entry.length} characters (${Buffer.byteLength(entry, "utf8")} bytes) to entry.txt`,
);
