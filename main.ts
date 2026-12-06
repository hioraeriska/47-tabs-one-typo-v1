import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I opened 47 tabs to fix one comma because tab 3 warned me the comma holds the server up, and tab 44 is already drafting its eulogy.";

const OUT_DIR =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";

function main(): void {
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(join(OUT_DIR, "entry.txt"), LINE, "utf8");
}

main();
