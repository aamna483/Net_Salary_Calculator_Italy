import sharp from "sharp";
import { mkdirSync } from "fs";
import { join } from "path";

const ROOT = "public";
const OUT = join(ROOT, "og");
const SIZE = { width: 1200, height: 630 };
const LIMIT = 150 * 1024;

const SOURCES = {
  "og-home.webp": "images/hero-background-wide.webp",
  "og-irpef.webp": "images/irpef/irpef-hero-wide.webp",
  "og-ccnl.webp": "images/ccnl/ccnl-commerce-contract.webp",
  "og-tredicesima.webp": "images/tredicesima/tredicesima-calculation.webp",
  "og-busta-paga.webp": "images/busta-paga/busta-paga-document.webp",
  "og-default.webp": "images/hero-background-wide.webp",
};

mkdirSync(OUT, { recursive: true });

for (const [outName, source] of Object.entries(SOURCES)) {
  const input = join(ROOT, source);
  let quality = 82;
  let out;

  while (true) {
    out = await sharp(input)
      .resize({ ...SIZE, fit: "cover", position: "centre" })
      .webp({ quality, effort: 6 })
      .toBuffer();
    if (out.length <= LIMIT || quality <= 50) break;
    quality -= 6;
  }

  const target = join(OUT, outName);
  await sharp(out).toFile(target);
  console.log(`${outName}: ${(out.length / 1024).toFixed(1)} KB (q=${quality})`);
}
