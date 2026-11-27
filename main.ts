// SPDX-License-Identifier: MIT
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1048576;
const dir = dirname(fileURLToPath(import.meta.url));
const src = join(dir, "entry.png");
if (!existsSync(src)) {
  console.error(`error: ${src} is missing — run node build.ts first`);
  process.exit(1);
}
const size = statSync(src).size;
if (size > MAX_BYTES) {
  console.error(`error: entry.png is ${size} bytes, over the ${MAX_BYTES} byte limit`);
  process.exit(1);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "entry.png"));
console.log(`entry.png (${size} bytes) written to ${join(outDir, "entry.png")}`);
