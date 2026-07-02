import fs from "node:fs";
import { globSync } from "node:fs";
import path from "node:path";

const chunksDir = ".next/static/chunks";
const chunk = fs
  .readdirSync(chunksDir)
  .find((f) => f.startsWith("1255-") && f.endsWith(".js"));

if (!chunk) {
  console.error("Framework chunk 1255-* not found");
  process.exit(1);
}

const content = fs.readFileSync(path.join(chunksDir, chunk), "utf8");
const patterns = [
  'trimStart"in String',
  "Array.prototype.at",
  "Array.prototype.flat",
  "Object.fromEntries",
  "Object.hasOwn",
  "canParse",
];

console.log(`Chunk: ${chunk} (${(content.length / 1024).toFixed(1)} KiB)`);
for (const p of patterns) {
  console.log(`  ${p}: ${content.includes(p) ? "FOUND" : "absent"}`);
}
